param([switch]$NoBrowser, [int]$Port=8765, [switch]$LoopbackOnly)
$ErrorActionPreference = 'Stop'
Add-Type -Path (Join-Path $PSScriptRoot 'LanRelay.cs')
$local = "http://127.0.0.1:$Port/"
$bind = if ($LoopbackOnly) { [Net.IPAddress]::Loopback } else { [Net.IPAddress]::Any }
$listener = [Net.Sockets.TcpListener]::new($bind,$Port)
try {
    $listener.Start()
} catch {
    throw "Could not open port $Port. Close any running Start.cmd or Start-LAN.cmd window, then try again. $($_.Exception.Message)"
}
try {
    Write-Host "Host  ${local}?lan=host"
    if (!$LoopbackOnly) {
        foreach ($address in [LanRelay]::Addresses()) {
            Write-Host "Join  http://${address}:$Port/"
        }
    }
    Write-Host "Keep this window and the host game tab open. Allow Private networks in Windows Firewall if prompted."
    if (!$NoBrowser) { Start-Process "${local}?lan=host" }
    $relay = [LanRelay]::new((Join-Path $PSScriptRoot 'site'))
    $relay.Run($listener)
} finally {
    $listener.Stop()
}
