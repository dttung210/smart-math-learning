. (Join-Path $PSScriptRoot 'common.ps1')
try {
 $node=Find-Tool 'node.exe';$git=Find-Tool 'git.exe';$npm=Find-Tool 'npm.cmd'
 if(-not $node -or -not $git -or -not $npm){throw 'Chay 01_CAI_DAT.bat truoc.'}
 Invoke-Checked $node @('--version');Invoke-Checked $git @('--version')
 $wr=Join-Path $Web 'node_modules\.bin\wrangler.cmd';if(-not(Test-Path -LiteralPath $wr)){throw 'Wrangler chua cai.'}
 Push-Location $Web
 try {Invoke-Checked $wr @('--version');Invoke-Checked $npm @('run','check')} finally {Pop-Location}
 if(Test-Path -LiteralPath (Join-Path $Local 'repos-status.json')){Get-Content -LiteralPath (Join-Path $Local 'repos-status.json') -Encoding UTF8 | Out-Host}
 Write-Host 'PASS: build va unit tests cuc bo; chua xac minh ket noi cloud.' -ForegroundColor Green
} catch {Fail $_.Exception.Message;exit 1}
