param([switch]$NoBrowser, [int]$Port=8765)
$ErrorActionPreference='Stop'
$root=Join-Path $PSScriptRoot 'site'
$types=@{
 '.html'='text/html; charset=utf-8'
 '.js'='application/javascript; charset=utf-8'
 '.wasm'='application/wasm'
 '.data'='application/octet-stream'
 '.json'='application/json'
 '.png'='image/png'
 '.ttf'='font/ttf'
 '.webmanifest'='application/manifest+json'
}
$routes=@{'/'='index.html'}
foreach($name in 'index.html','client.js','client.wasm','world/world.js','world/world.wasm','world/world.data','tablet.js','offline.js','Ubuntu-B.ttf','favicon-32x32.png','app.webmanifest','world/discovery/map-0.json','world/discovery/latency.json','world/discovery/empty.json','world/discovery/server.json','world/discovery/missing.json'){
 $routes["/$name"]=$name
}
$url="http://127.0.0.1:$Port/"
$server=[Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback,$Port)
try { $server.Start() } catch {
 $failure = $_
 try { $page = Invoke-WebRequest -UseBasicParsing -TimeoutSec 3 -Uri $url }
 catch { throw $failure }
 if ($page.Content -notmatch '367f7f58cf1d58cdab9c5375804f83d84adb471f') { throw $failure }
 if (!$NoBrowser) { Start-Process $url }
 return
}
try {
 Write-Host "Open $url   Keep this window open. Press Ctrl+C to stop."
 if(!$NoBrowser){Start-Process $url}
 while($true){
  if(!$server.Pending()){Start-Sleep -Milliseconds 15;continue}
  $client=$server.AcceptTcpClient()
  try {
   $client.ReceiveTimeout=1500
   $client.SendTimeout=10000
   $stream=$client.GetStream()
   $reader=[IO.StreamReader]::new($stream,[Text.Encoding]::ASCII)
   $line=$reader.ReadLine()
   if($line -notmatch '^(GET|HEAD) (/[^? ]*)(?:\?[^ ]*)? HTTP/1\.[01]$'){continue}
   $method=$Matches[1]
   $name=$routes[$Matches[2]]
   while($reader.ReadLine()){}
   $status='404 Not Found'
   $length=0
   $type='text/plain'
   if($name){
    $file=Get-Item -LiteralPath (Join-Path $root $name)
    $length=$file.Length
    $type=$types[$file.Extension]
    $status='200 OK'
   }
   $header="HTTP/1.1 $status`r`nContent-Type: $type`r`nContent-Length: $length`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
   $bytes=[Text.Encoding]::ASCII.GetBytes($header)
   $stream.Write($bytes,0,$bytes.Length)
   if($length -and $method -eq 'GET'){
    $inputFile=$file.OpenRead()
    try{$inputFile.CopyTo($stream)}finally{$inputFile.Dispose()}
   }
  } catch [IO.IOException] { Write-Verbose $_ }
  finally { $client.Dispose() }
 }
} finally { $server.Stop() }


