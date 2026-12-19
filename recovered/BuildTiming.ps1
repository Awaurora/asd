$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -TypeDefinition @"
using System;
using System.IO;
using System.Text;
using System.Collections.Generic;
public static class TimingBuild {
 static int Read(byte[] b,ref int p) {
   int v=0,s=0;do { v|=(b[p]&127)<<s;s+=7; } while(b[p++]>=128);return v;
 }
 static byte[] Num(int n) {
   var a=new List<byte>();do{a.Add((byte)((n&127)|(n>=128?128:0))); n>>=7;}while(n>0);return a.ToArray();
 }
 static byte[] Join(params byte[][] parts) {
   var m=new MemoryStream();foreach(var p in parts)m.Write(p,0,p.Length);return m.ToArray();
 }
 static byte[] Slice(byte[] b,int from,int end) {
   var a=new byte[end-from];Buffer.BlockCopy(b,from,a,0,a.Length);return a;
 }
 static byte[] D(double x){return Join(new byte[]{0x44},BitConverter.GetBytes(x));}
 public static byte[] Patch(byte[] b,bool client,double[] damage) {
   var output=new MemoryStream();
   output.Write(b,0,8);
   int pos=8,global=-1;bool done=false;
   while(pos<b.Length){
     byte id=b[pos++];int len=Read(b,ref pos),end=pos+len;
     byte[] section=Slice(b,pos,end);
     if(id==6 || id==7){
       int p=pos,n=Read(b,ref p);
       if(id==6)global=n;
       byte[] extra=id==6 ? Join(new byte[]{0x7c,1},D(1),new byte[]{11}) :
         Join(new byte[]{11},Encoding.ASCII.GetBytes("petalReload"),new byte[]{3},Num(global));
       string field=client?"timeFormat":"extraPetalHits";
       byte[] more=id==6 ? Join(new byte[]{0x7f,1,0x41},Num(client?90466:0),new byte[]{11}) :
         Join(Num(field.Length),Encoding.ASCII.GetBytes(field),new byte[]{3},Num(global+1));
       section=Join(Num(n+2),Slice(b,p,end),extra,more);
       if(!client && id==6) {
         // Private i32 counters: contact pass, hit flag, equipment cursor.
         byte[] zero={0x7f,1,0x41,0,11};
         section=Join(Num(n+7),Slice(b,p,end),extra,more,zero,zero,zero,
           new byte[]{0x7e,1,0x42,0,11},zero);
       } else if(!client && id==7) {
         section=Join(Num(n+4),Slice(b,p,end),extra,more,
           Num(9),Encoding.ASCII.GetBytes("initialXp"),new byte[]{3},Num(global+5),
           Num(12),Encoding.ASCII.GetBytes("inventorySql"),new byte[]{3},Num(global+6));
       }
     }
     if(id==10){
       int p=pos,n=Read(b,ref p);
       var functions=new MemoryStream();
       for(int i=0;i<n;i++){
         int prefix=p,size=Read(b,ref p),last=p+size;
         int at=client?0x29abb9:0x5b813;
         if(p<=at && at<last){
           byte[] body;
           if(client){
             // Tooltip only. Scale native base milliseconds using the active
             // world modifier. Round up to ticks, using milliseconds for 25ms ticks.
             byte[] seconds=Join(new byte[]{0x23},Num(global),Slice(b,0x29ac7d,0x29ac8c),
               D(25),new byte[]{0xa3},D(1e-8),new byte[]{0xa1,0x9b},D(40),new byte[]{0xa3});
             foreach(int offset in new int[]{0x29ace1,0x29ae85}){
               // Select a dedicated format only for the cooldown field.
               for(int j=0;j<11;j++)b[offset+j]=1;
               b[offset]=0x23; b[offset+1]=(byte)(global+1);
             }
             body=Join(Slice(b,p,at),seconds,Slice(b,0x29aca0,last));
           }else{
             // Publish the value used by the world after talents and equipment.
             body=Join(Slice(b,p,at),new byte[]{0x20,18,0x24},Num(global),Slice(b,at,last));
           }
           byte[] updated=Join(Num(body.Length),body);functions.Write(updated,0,updated.Length);
           done=true;
         } else if(!client && p<=0x5fa49 && last>0x5fd2b) {
           // Battery. Search around the flower (local 5), not the rammer.
           // Native chain length counts the first strike. The catalog's
           // bounces are additional targets. Each charge has its own hit set.
           int origin=0x5fa49,cast=0x5fd0e,after=0x5fd2b;
           byte[] bolt=Join(Slice(b,cast,cast+20),new byte[]{0x41,1,0x6a},Slice(b,cast+20,after));
           byte[] body=Join(Slice(b,p,origin),new byte[]{0x20,5},Slice(b,origin+7,cast),
             bolt,bolt,bolt,Slice(b,after,last));
           byte[] updated=Join(Num(body.Length),body);
           functions.Write(updated,0,updated.Length);
         } else if(!client && p<=0xdd9b2 && last>0xdd9b2) {
           // On intermediate 25ms frames run only the petal contact path
           // (local 11), excluding projectiles (local 32). All original
           // overlap, active-state, HP and retaliation checks still apply.
           byte[] gate=Join(new byte[]{0x20,9,0x2b,3,0xb8,7},D(40),
             new byte[]{0xa2,0x9e,0xab,0x41,1,0x71,0x20,11,0x45,0x20,32,0x72,0x71,0x0d,0});
           // 40 world steps/s, alternating 2 and 3 contact passes per step.
           // Re-enter only after native damage resolution (call 523), so
           // retaliation, broken petals and dead targets affect the next pass.
           byte[] pass=Num(global+2),hit=Num(global+3);
           byte[] begin=Join(new byte[]{0x41,0,0x24},pass,
             new byte[]{3,0x40,0x41,0,0x24},hit);
           // On further passes, resolve each currently equipped handle in
           // the entity tree instead of scanning thousands of unrelated mobs.
           // The preceding damage pass may have invalidated a petal handle.
           byte[] cursor=Num(global+4);
           begin=Join(begin,new byte[]{0x20,9,0x28,2,0xc0,3,0x24},cursor);
           byte[] nextPetal=Join(new byte[]{0x23},pass,new byte[]{4,0x40,3,0x40,0x23},cursor,
             new byte[]{0x20,9,0x28,2,0xc4,3,0x4f,0x0d,3,0x20,9,0x23},cursor,
             new byte[]{0x41,8,0x6a,0x10},Num(341),new byte[]{0x21,8,0x23},cursor,
             new byte[]{0x41,0xe0,1,0x6a,0x24},cursor,
             new byte[]{0x20,8,0x45,0x0d,0,0x20,8,0x41,32,0x6b,0x21,8,11,11});
           byte[] advance=Join(new byte[]{0x23},pass,new byte[]{0x0d,0});
           byte[] odd=Join(new byte[]{0x20,9,0x2b,3,0xb8,7},D(40),
             new byte[]{0xa2,0x9e,0xab,0x41,1,0x71});
           // Extra passes only process live contact petals (not projectiles).
           gate=Join(gate,new byte[]{0x23},pass,new byte[]{4,0x40,
             0x20,50,0x45,0x0d,1,0x20,8,0x2b,3,64},D(0),
             new byte[]{0x65,0x0d,1,11});
           byte[] count=Join(new byte[]{0x20,44,0x41,0xc5,0xc5,0,0x46,4,0x40,
             0x41,1,0x24},hit,new byte[]{0x23},pass,odd,
             new byte[]{0x72,4,0x40,0x23},Num(global+1),
             new byte[]{0x41,1,0x6a,0x24},Num(global+1),new byte[]{11,11});
           // Keep the separate body/environment update (table 271) at 40 Hz.
           byte[] once=Join(new byte[]{0x23},pass,new byte[]{0x45,4,0x40},
             Slice(b,0xdfb7a,0xdfb83),new byte[]{11});
           byte[] repeat=Join(new byte[]{0x23},pass,new byte[]{0x41,1,0x6a,0x24},pass,
             new byte[]{0x23},hit,new byte[]{0x23},pass,new byte[]{0x41,2},odd,
             new byte[]{0x6a,0x49,0x71,0x0d,0,11});
           // Mob AI calls the radius function in three acquisition/retention
           // paths. Scale its return value after mob and rarity modifiers.
           // WorldInstance (local 9) +8 holds the compiled map pointer.
           // Check both the inline string length and all eight bytes so
           // br/ant_hell and other maps keep their original ranges.
           byte[] ant=new byte[]{
             0x20,9,0x28,2,8,0x2d,0,11,0x41,8,0x46,
             0x20,9,0x28,2,8,0x29,0,0,
             0x41,0x92,0xb6,1,0x29,0,0,0x51,0x71};
           byte[] scale=Join(D(2),D(1),ant,new byte[]{0x1b,0xa2});
           // Raise both spawn-loop guards only for this map.
           // Compare current population to the already rounded group target.
           // Shift by 1 only in Ant Hell, by 0 everywhere else.
           byte[] target=Join(ant,new byte[]{0x74});
           int start=0xe42cb,stop=0xe585d;
           byte[] limit=Join(new byte[]{0x41,0x80,0xc0,0},Slice(b,stop,stop+3),ant,new byte[]{0x1b});
           byte[] maximum=Join(new byte[]{0x41,0xff,0x3f},Slice(b,start,start+3),ant,new byte[]{0x1b});
           int a=0xd44a8,c=0xd49ec,d=0xd4bb5;
           if(p>a || b[a-2]!=0x10 || b[c-2]!=0x10 || b[d-2]!=0x10)
             throw new InvalidDataException("Unexpected aggro call sites");
           // Lightning. Contact record +120 is rarity. The catalog has
           // rarity + 2 bounces, plus one initial hit. Supply the actual
           // contact handle saved at stack +1192 as the forced first target.
           // If the contact record lacks a damage value, use the exported
           // lightning attribute. Local 4 now holds rarity + 3.
           byte[] fallback=D(damage[0]);
           for(int tier=1;tier<damage.Length;tier++)
             fallback=Join(D(damage[tier]),fallback,new byte[]{0x20,4,0x41,(byte)(tier+3),0x4f,0x1b});
           byte[] lightning=Join(new byte[]{0x20,8,0x28,2,120,0x41,3,0x6a},Slice(b,0xde5b1,0xde5bb),
             new byte[]{0x20,60},D(0),new byte[]{0x65,4,0x40},fallback,new byte[]{0x21,60,11},
             Slice(b,0xde5bb,0xde64e),
             new byte[]{0x20,14,0x41},Num(1192),new byte[]{0x6a});
           int delta=lightning.Length-(0xde654-0xde5ab)+begin.Length+repeat.Length+once.Length-9+nextPetal.Length+advance.Length;
           byte[] updated=Join(Num(size+delta+gate.Length+count.Length+3*scale.Length+limit.Length+maximum.Length-6+3*target.Length),
             Slice(b,p,a),scale,Slice(b,a,c),scale,Slice(b,c,d),scale,
             Slice(b,d,0xdd7c3),begin,Slice(b,0xdd7c3,0xdd8ba),nextPetal,Slice(b,0xdd8ba,0xdd9b2),gate,
             Slice(b,0xdd9b2,0xde5ab),lightning,Slice(b,0xde654,0xded28),count,
             Slice(b,0xded28,0xdfb2c),advance,Slice(b,0xdfb2c,0xdfb7a),once,Slice(b,0xdfb83,0xe0163),repeat,Slice(b,0xe0163,0xe41bf),target,
             Slice(b,0xe41bf,0xe4257),target,Slice(b,0xe4257,start),maximum,
             Slice(b,start+3,0xe5858),target,Slice(b,0xe5858,stop),limit,Slice(b,stop+3,last));
           functions.Write(updated,0,updated.Length);
         } else if(!client && p<=0xf1886 && last>0xf1b2e) {
           // Starter transaction uses the chosen SQL and experience for new saves.
           // The original values remain the defaults when no override is supplied.
           byte[] inventory=Join(new byte[]{0x23},Num(global+6),
             new byte[]{4,0x7f,0x23},Num(global+6),new byte[]{5},
             Slice(b,0xf1886,0xf188a),new byte[]{11});
           byte[] xp=Join(new byte[]{0x23},Num(global+6),
             new byte[]{4,0x7e,0x23},Num(global+5),new byte[]{5},
             Slice(b,0xf1b25,0xf1b2d),new byte[]{11});
           byte[] body=Join(Slice(b,p,0xf1886),inventory,Slice(b,0xf188a,0xf1b25),
             xp,Slice(b,0xf1b2d,last));
           byte[] updated=Join(Num(body.Length),body);
           functions.Write(updated,0,updated.Length);
         } else {
           functions.Write(b,prefix,last-prefix);
         }
         p=last;
         if (i==n-1) section=Join(Num(n),functions.ToArray());
       }
     }
     output.WriteByte(id);var l=Num(section.Length);output.Write(l,0,l.Length);output.Write(section,0,section.Length);
     pos=end;
   }
   if(!done||global<0)throw new InvalidDataException();
   return output.ToArray();
 }
}
"@
$catalog=Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot 'unpacked/data/catalog/catalog.json') | ConvertFrom-Json
$rows=($catalog.petals | Where-Object sid -eq lightning).rarities
$damage=foreach($r in $rows) {
 if($r.status -ne "exported"){continue}
 if($r.derived.attributes.bounces -ne ($r.rarity+2) -or $r.derived.attributes.lightning -le 0){throw 'Unexpected lightning attributes'}
 $r.derived.attributes.lightning
}
$archive=[IO.Compression.ZipFile]::OpenRead((Join-Path $PSScriptRoot '../recovered-auto.zip'))
try {
 foreach($path in 'site/client.wasm','site/world/world.wasm') {
  $entry=$archive.Entries|Where-Object {$_.FullName.Replace('\','/') -eq $path}
  $mem=[IO.MemoryStream]::new()
  $stream=$entry.Open()
  try {$stream.CopyTo($mem)} finally {$stream.Dispose()}
  $bytes=$mem.ToArray()
  $client=$path -eq 'site/client.wasm'
  $hash=[BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash($bytes)).Replace('-','')
  $expected=if($client){'0EAC9565F03DB5CB53BD4EFB5EEEF9625D5CE96EA39E13D19E122F1AB4D31D10'}else{'2A69D47324AF554C7A7125A898C126E7BB6B4BBFBF161E34FEAC1B0AF63CF605'}
  if($hash -ne $expected){throw 'Unexpected input build'}
  [IO.File]::WriteAllBytes((Join-Path $PSScriptRoot $path),[TimingBuild]::Patch($bytes,$client,$damage))
 }
} finally {$archive.Dispose()}
