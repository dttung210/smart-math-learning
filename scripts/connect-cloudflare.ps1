. (Join-Path $PSScriptRoot 'common.ps1')
try {
 $wr=Join-Path $Web 'node_modules\.bin\wrangler.cmd';if(-not(Test-Path -LiteralPath $wr)){throw 'Chay 01_CAI_DAT.bat truoc.'}
 Write-Host 'Dang nhap Cloudflare qua trinh duyet. Khong tao D1, khong deploy, khong bat billing.'
 Write-Host 'Neu chua co tai khoan: https://dash.cloudflare.com/sign-up . Chi dung Free.'
 if((Read-Host 'Tiep tuc dang nhap? Nhap Y') -notmatch '^[Yy]$'){exit 0}
 Push-Location $Web
 try {Invoke-Checked $wr @('login');Invoke-Checked $wr @('whoami')} finally {Pop-Location}
 Write-Host 'Kiem tra dung tai khoan Free. Giao Antigravity tao tai nguyen khi ban dong y.' -ForegroundColor Green
} catch {Fail $_.Exception.Message;exit 1}
