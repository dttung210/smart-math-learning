. (Join-Path $PSScriptRoot 'common.ps1')
try {
    $prompt=Join-Path $Root 'MASTER_PROMPT.txt'
    if (-not (Test-Path -LiteralPath $prompt)) { throw 'MASTER_PROMPT.txt not found.' }
    $copied=$false
    if (Get-Command Set-Clipboard -ErrorAction SilentlyContinue) {
        try { Get-Content -LiteralPath $prompt -Raw -Encoding UTF8 | Set-Clipboard; $copied=$true } catch { Write-Host 'Clipboard unavailable; use Ctrl+A and Ctrl+C in Notepad.' }
    }
    Start-Process notepad.exe -ArgumentList ('"'+$prompt+'"')
    Start-Process explorer.exe -ArgumentList ('"'+$Root+'"')
    if ($copied) { Write-Host 'Prompt copied to clipboard.' -ForegroundColor Green }
    Write-Host 'Open THIS folder in Antigravity, open Agent, paste the prompt and send.'
} catch { Fail $_.Exception.Message; exit 1 }
