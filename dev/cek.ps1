param([int]$b = 0, [int]$n = 8, [string]$out = "$env:TEMP\bas_poz.png", [string]$url = "")
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
if (-not (Test-Path $edge)) { $edge = "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe" }
if (-not $url) { $url = "http://localhost:8812/dev/pozlar.html?b=$b&n=$n" }
& $edge --headless=new --disable-gpu --hide-scrollbars --window-size=1400,1000 --virtual-time-budget=500 "--screenshot=$out" $url 2>$null | Out-Null
Start-Sleep -Milliseconds 300
Write-Output $out
