using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Security.Cryptography;
using System.Text;
using System.Threading;

public sealed class LanRelay {
    private const int MaxPacket = 1024 * 1024;
    private const int MaxConnections = 96;
    private const byte Open = 1, Close = 2, Data = 3;
    private static readonly Encoding Ascii = Encoding.ASCII;
    private readonly ConcurrentDictionary<int, Peer> players = new ConcurrentDictionary<int, Peer>();
    private readonly object hostGate = new object();
    private Peer host;
    private int nextId, connections;
    private readonly string root;
    private readonly HashSet<string> files = new HashSet<string>(StringComparer.Ordinal) {
        "index.html","client.js","client.wasm","world/world.js","world/world.wasm","world/world.data",
        "tablet.js","offline.js","Ubuntu-B.ttf","favicon-32x32.png","app.webmanifest",
        "world/discovery/map-0.json","world/discovery/latency.json","world/discovery/empty.json",
        "world/discovery/server.json","world/discovery/missing.json"
    };

    public LanRelay(string root) { this.root = root; }

    public static string[] Addresses() {
        return NetworkInterface.GetAllNetworkInterfaces()
            .Where(n => n.OperationalStatus == OperationalStatus.Up)
            .SelectMany(n => n.GetIPProperties().UnicastAddresses)
            .Select(a => a.Address).Where(a => IsLanAddress(a) && !IPAddress.IsLoopback(a))
            .Select(a => a.ToString()).Distinct().ToArray();
    }

    private static bool IsLanAddress(IPAddress address) {
        if (IPAddress.IsLoopback(address)) return true;
        byte[] b = address.GetAddressBytes();
        return b.Length == 4 && (b[0] == 10 || (b[0] == 172 && b[1] >= 16 && b[1] <= 31) ||
            (b[0] == 192 && b[1] == 168) || (b[0] == 169 && b[1] == 254));
    }

    public void Run(TcpListener listener) {
        int workers, completion;
        ThreadPool.GetMinThreads(out workers,out completion);
        ThreadPool.SetMinThreads(Math.Max(workers,32),completion);
        while (true) {
            TcpClient tcp = listener.AcceptTcpClient();
            if (!IsLanAddress(((IPEndPoint)tcp.Client.RemoteEndPoint).Address)) {
                tcp.Dispose();
                continue;
            }
            if (Interlocked.Increment(ref connections) > MaxConnections) {
                Interlocked.Decrement(ref connections);
                tcp.Dispose();
                continue;
            }
            ThreadPool.QueueUserWorkItem(_ => {
                try { using (tcp) Serve(tcp); }
                catch (IOException) {}
                catch (SocketException) {}
                catch (ObjectDisposedException) {}
                finally { Interlocked.Decrement(ref connections); }
            });
        }
    }

    private void Serve(TcpClient tcp) {
        tcp.NoDelay = true;
        tcp.ReceiveTimeout = 5000;
        tcp.SendTimeout = 5000;
        NetworkStream stream = tcp.GetStream();
        string request = ReadHeader(stream);
        string[] lines = request.Split(new[] {"\r\n"}, StringSplitOptions.None);
        string[] first = lines[0].Split(' ');
        if (first.Length != 3 || (first[0] != "GET" && first[0] != "HEAD")) {
            Reply(stream,"405 Method Not Allowed","text/plain",null, false);
            return;
        }
        var headers = new Dictionary<string,string>(StringComparer.OrdinalIgnoreCase);
        foreach (string line in lines.Skip(1)) {
            int colon = line.IndexOf(':');
            if (colon > 0) headers[line.Substring(0,colon).Trim()] = line.Substring(colon + 1).Trim();
        }
        string path = first[1].Split('?')[0];
        if (path == "/lan/status") {
            bool ready;
            lock (hostGate) ready = host != null;
            byte[] body = Ascii.GetBytes(ready ? "{\"ready\":true}" : "{\"ready\":false}");
            using (var data = new MemoryStream(body)) Reply(stream,"200 OK","application/json",data,first[0]=="HEAD");
            return;
        }
        if (path == "/lan/host" || path == "/lan/play") {
            bool isHost = path == "/lan/host";
            bool local = IPAddress.IsLoopback(((IPEndPoint)tcp.Client.RemoteEndPoint).Address);
            string authority, origin, upgrade, key, version;
            if (first[0] != "GET" || (isHost && !local) ||
                !headers.TryGetValue("Host",out authority) || !ValidAuthority(authority, ((IPEndPoint)tcp.Client.LocalEndPoint).Port, isHost) ||
                !headers.TryGetValue("Origin",out origin) || !String.Equals(origin, "http://" + authority, StringComparison.OrdinalIgnoreCase) ||
                !headers.TryGetValue("Upgrade",out upgrade) || !String.Equals(upgrade,"websocket",StringComparison.OrdinalIgnoreCase) ||
                !headers.TryGetValue("Sec-WebSocket-Key",out key) || !ValidKey(key) ||
                !headers.TryGetValue("Sec-WebSocket-Version",out version) || version != "13") {
                Reply(stream,"403 Forbidden","text/plain",null,false);
                return;
            }
            if (isHost) ServeHost(tcp,stream,key); else ServePlayer(tcp,stream,key);
            return;
        }
        string name = path == "/" ? "index.html" : path.TrimStart('/');
        if (!files.Contains(name)) {
            Reply(stream,"404 Not Found","text/plain",null,false);
            return;
        }
        using (var file = File.OpenRead(Path.Combine(root,name)))
            Reply(stream,"200 OK",Mime(name),file,first[0] == "HEAD");
    }

    private static bool ValidAuthority(string authority, int port, bool hostOnly) {
        Uri url;
        if (!Uri.TryCreate("http://" + authority,UriKind.Absolute,out url) || url.Port != port ||
            url.PathAndQuery != "/" || url.Fragment.Length != 0 || url.UserInfo.Length != 0) return false;
        if (url.Host == "localhost") return true;
        IPAddress address;
        return IPAddress.TryParse(url.Host,out address) && IsLanAddress(address) &&
            (!hostOnly || IPAddress.IsLoopback(address));
    }

    private static bool ValidKey(string key) {
        try { return Convert.FromBase64String(key).Length == 16; }
        catch (FormatException) { return false; }
    }

    private void ServeHost(TcpClient tcp, NetworkStream stream, string key) {
        Peer peer;
        lock (hostGate) {
            if (host != null) { Reply(stream,"409 Conflict","text/plain",null,false); return; }
            peer = Upgrade(tcp,stream,key);
            host = peer;
        }
        try {
            byte[] message;
            while ((message = peer.Read()) != null) {
                if (message.Length < 5) continue;
                int id = BitConverter.ToInt32(message,1);
                Peer player;
                if (!players.TryGetValue(id,out player)) continue;
                if (message[0] == Data) player.TrySend(message,5,message.Length-5);
                else if (message[0] == Close) player.Dispose();
            }
        } finally {
            lock (hostGate) {
                host = null;
                foreach (var player in players.Values) player.Dispose();
            }
            peer.Dispose();
        }
    }

    private void ServePlayer(TcpClient tcp, NetworkStream stream, string key) {
        Peer player, owner;
        int id;
        lock (hostGate) {
            owner = host;
            if (owner == null || players.Count >= 64) {
                Reply(stream,"503 Service Unavailable","text/plain",null,false);
                return;
            }
            player = Upgrade(tcp,stream,key);
            id = Interlocked.Increment(ref nextId);
            players.TryAdd(id,player);
        }
        try {
            if (!SendToOwner(owner,Open,id,null)) return;
            byte[] message;
            while ((message = player.Read()) != null)
                if (!SendToOwner(owner,Data,id,message)) break;
        } finally {
            Peer removed;
            players.TryRemove(id,out removed);
            SendToOwner(owner,Close,id,null);
            player.Dispose();
        }
    }

    private static bool SendToOwner(Peer owner, byte kind, int id, byte[] body) {
        var frame = new byte[5 + (body == null ? 0 : body.Length)];
        frame[0] = kind;
        Buffer.BlockCopy(BitConverter.GetBytes(id),0,frame,1,4);
        if (body != null) Buffer.BlockCopy(body,0,frame,5,body.Length);
        return owner.TrySend(frame,0,frame.Length);
    }

    private static Peer Upgrade(TcpClient tcp, NetworkStream stream, string key) {
        string accept;
        using (var sha1 = SHA1.Create())
            accept = Convert.ToBase64String(sha1.ComputeHash(Ascii.GetBytes(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11")));
        var bytes = Ascii.GetBytes("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + accept + "\r\n\r\n");
        stream.Write(bytes,0,bytes.Length);
        tcp.ReceiveTimeout = 0;
        return new Peer(tcp,stream);
    }

    private static string ReadHeader(Stream stream) {
        using (var buffer = new MemoryStream()) {
            uint end = 0;
            while (buffer.Length < 16384) {
                int b = stream.ReadByte();
                if (b < 0) throw new EndOfStreamException();
                buffer.WriteByte((byte)b);
                end = (end << 8) | (uint)b;
                if (end == 0x0D0A0D0A) return Ascii.GetString(buffer.ToArray());
            }
            throw new IOException("HTTP header too large");
        }
    }

    private static void Reply(Stream stream,string status,string type,Stream body,bool head) {
        var bytes = Ascii.GetBytes("HTTP/1.1 " + status + "\r\nContent-Type: " + type +
            "\r\nContent-Length: " + (body == null ? 0 : body.Length) + "\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n");
        stream.Write(bytes,0,bytes.Length);
        if (!head && body != null) body.CopyTo(stream);
    }

    private static string Mime(string path) {
        switch (Path.GetExtension(path)) {
            case ".html": return "text/html; charset=utf-8";
            case ".js": return "application/javascript; charset=utf-8";
            case ".wasm": return "application/wasm";
            case ".json": return "application/json";
            case ".png": return "image/png";
            case ".ttf": return "font/ttf";
            case ".webmanifest": return "application/manifest+json";
            default: return "application/octet-stream";
        }
    }

    private sealed class Peer : IDisposable {
        private readonly TcpClient client;
        private readonly Stream stream;
        private readonly object writeGate = new object();

        public Peer(TcpClient client, Stream stream) { this.client=client; this.stream=stream; }
        public void Dispose() { client.Close(); }

        private int ReadByte() {
            int b = stream.ReadByte();
            if (b < 0) throw new EndOfStreamException();
            return b;
        }

        private byte[] ReadExact(int count) {
            byte[] bytes = new byte[count];
            for (int i=0; i<count;) {
                int got=stream.Read(bytes,i,count-i);
                if (got<=0) throw new EndOfStreamException();
                i+=got;
            }
            return bytes;
        }

        public byte[] Read() {
            using (var fragments = new MemoryStream()) {
                bool continuing = false;
                while (true) {
                    int first=ReadByte(), second=ReadByte(), op=first & 15;
                    bool last=(first & 128)!=0;
                    if ((first & 112)!=0 || (second & 128)==0) throw new IOException("Invalid WebSocket frame");
                    ulong length=(ulong)(second & 127);
                    if (length==126) length=(ulong)((ReadByte()<<8)|ReadByte());
                    else if (length==127) for (int i=0; i<8; i++) {
                        if (i==0) length=0;
                        length=(length<<8)|(uint)ReadByte();
                    }
                    if (length>(ulong)(MaxPacket + 5 - fragments.Length) ||
                        (op>=8 && (!last || length>125))) throw new IOException("WebSocket message too large");
                    byte[] mask=ReadExact(4), payload=ReadExact((int)length);
                    for (int i=0; i<payload.Length; i++) payload[i]^=mask[i&3];
                    if (op==8) { TrySend(payload,0,payload.Length,8); return null; }
                    if (op==9) { if (!TrySend(payload,0,payload.Length,10)) return null; continue; }
                    if (op==10) continue;
                    if ((!continuing && op!=2) || (continuing && op!=0))
                        throw new IOException("Only binary WebSocket messages are supported");
                    fragments.Write(payload,0,payload.Length);
                    if (last) return fragments.ToArray();
                    continuing=true;
                }
            }
        }

        public bool TrySend(byte[] bytes,int offset,int size,int opcode=2) {
            lock (writeGate) {
                try {
                    int first=128|opcode;
                    if (size<126) stream.Write(new byte[]{(byte)first,(byte)size},0,2);
                    else if (size<=65535) stream.Write(new byte[]{(byte)first,126,(byte)(size>>8),(byte)size},0,4);
                    else stream.Write(new byte[]{(byte)first,127,0,0,0,0,(byte)(size>>24),(byte)(size>>16),(byte)(size>>8),(byte)size},0,10);
                    stream.Write(bytes,offset,size);
                    return true;
                } catch (IOException) { Dispose(); return false; }
                  catch (ObjectDisposedException) { return false; }
            }
        }
    }
}
