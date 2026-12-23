# Rebuild ../intro.mp4 and ../intro-poster.jpg from src\ (uses the globally installed Remotion and local Chrome).
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$global = (npm root -g).Trim()
$made = -not (Test-Path node_modules)
if ($made) { New-Item -ItemType Junction -Path node_modules -Target $global | Out-Null }
try {
    $browser = @("--browser-executable=$env:ProgramFiles\Google\Chrome\Application\chrome.exe", '--chrome-mode=chrome-for-testing')
    remotion render src/index.jsx Intro ../intro.mp4 --crf=23 --muted --color-space=bt709 @browser
    if ($LASTEXITCODE) { throw 'video render failed' }
    remotion still src/index.jsx Intro ../intro-poster.jpg --frame=112 @browser
    if ($LASTEXITCODE) { throw 'poster render failed' }
}
finally {
    # remove only the junction, never its target
    if ($made) { [IO.Directory]::Delete((Join-Path $PSScriptRoot 'node_modules')) }
}
