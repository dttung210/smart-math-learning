. (Join-Path $PSScriptRoot 'common.ps1')
try {
    if (-not (Test-Path -LiteralPath $Clasp)) { throw 'Run 01_CAI_DAT.bat first.' }
    Write-Status 'SMART MATH LEARNING - STEP 3: GOOGLE CONNECTION'
    Write-Host '1. Your browser will open Google Apps Script settings.'
    Write-Host '2. Sign in with the account that owns your learning Drive.'
    Write-Host '3. Enable Google Apps Script API if permitted by your account administrator.'
    Start-Process 'https://script.google.com/home/usersettings'
    $answer=Read-Host 'After enabling the API, type Y to authorize clasp in the browser (or N to stop)'
    if ($answer -notmatch '^[Yy]$') { Write-Host 'Stopped. You can run this step again.'; exit 0 }
    Write-Host 'Review Google consent yourself. Never paste passwords or verification codes into AI chat.' -ForegroundColor Yellow
    Push-Location $Tools
    try { Invoke-Checked $Clasp @('login') } finally { Pop-Location }
    Write-Host 'clasp login returned successfully. Antigravity must still verify the selected account and API permissions before creating cloud resources.' -ForegroundColor Green
    Write-Host 'Next: open the extracted project folder in Antigravity and run 04_MO_PROMPT.bat.'
} catch { Fail $_.Exception.Message; exit 1 }
