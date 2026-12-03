. (Join-Path $PSScriptRoot 'common.ps1')
try {
    $npm = Find-Tool 'npm.cmd'
    if (-not $npm -or -not (Test-Path (Join-Path $Root 'web\node_modules\.bin\vite.cmd'))) { throw 'Run 01_CAI_DAT.bat first.' }
    Write-Host 'DEMO ONLY - no real accounts or Google/Cloudflare connection.' -ForegroundColor Yellow
    Write-Host 'This starts a local server on 127.0.0.1 only. Press Ctrl+C to stop.'
    Push-Location (Join-Path $Root 'web')
    try { Invoke-Checked $npm @('run','dev','--','--open') } finally { Pop-Location }
} catch { Fail $_.Exception.Message; exit 1 }
