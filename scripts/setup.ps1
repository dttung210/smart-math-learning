# Online setup for Windows PowerShell. Does not provision or deploy cloud resources.
. (Join-Path $PSScriptRoot 'common.ps1')
function Ensure-Tool([string]$name,[string]$id,[string]$url) {
 $found=Find-Tool $name; if($found){return $found}
 $winget=Find-Tool 'winget.exe'
 if(-not $winget){throw "Thieu $name va WinGet. Tai tu $url, sau do chay lai."}
 Invoke-Checked $winget @('install','--id',$id,'--exact','--source','winget','--interactive')
 Refresh-ToolPath
 $found=Find-Tool $name; if(-not $found){throw "Chua tim thay $name. Dong cua so, mo lai bo cai."};return $found
}
try {
 Write-Status 'SMART MATH LEARNING 3.0 - CAI DAT ONLINE'
 Write-Host 'Cai Git/Node neu thieu, tai 13 repo tham khao, cai thu vien npm cuc bo (gom Wrangler). Can Internet. Khong deploy, khong tao cloud, khong thu phi.'
 if((Read-Host 'Dong y cai dat tu nguon chinh thuc? Nhap Y') -notmatch '^[Yy]$'){exit 0}
 Ensure-Dir $Local;Ensure-Dir $Repos
 $node=Ensure-Tool 'node.exe' 'OpenJS.NodeJS.LTS' 'https://nodejs.org/en/download'
 $git=Ensure-Tool 'git.exe' 'Git.Git' 'https://git-scm.com/download/win'
 $npm=Find-Tool 'npm.cmd';if(-not $npm){throw 'Thieu npm.cmd. Cai lai Node LTS.'}
 $version=(& $node --version | Select-Object -First 1)
 if($LASTEXITCODE -ne 0 -or $version -notmatch '^v(\d+)\.(\d+)\.(\d+)$' -or [version]($version.TrimStart('v')) -lt [version]'22.12.0'){throw 'Can Node.js LTS tu 22.12.0. Khong tu ghi de ban hien co.'}
 $results=@();$manifest=Get-Content -Raw -LiteralPath (Join-Path $Root 'repos.json') -Encoding UTF8 | ConvertFrom-Json
 foreach($r in $manifest){
  if($r.name -notmatch '^[a-z0-9-]+$' -or $r.url -notmatch '^https://github\.com/[A-Za-z0-9_-]+/[A-Za-z0-9_.-]+\.git$'){throw 'Manifest repo khong hop le.'}
  $dest=Join-Path $Repos $r.name
  try {
   if(Test-Path -LiteralPath $dest){
    if(-not (Test-Path -LiteralPath (Join-Path $dest '.git'))){throw 'Thu muc da co khong phai repo.'}
    $origin=(& $git -C $dest remote get-url origin | Select-Object -First 1)
    if($LASTEXITCODE -ne 0 -or $origin -ne $r.url){throw 'Origin khong khop; giu nguyen du lieu.'}
   } else {
    $temp=Join-Path $Repos ($r.name+'.download-'+[Guid]::NewGuid().ToString('N'))
    Invoke-Checked $git @('clone','--depth','1','--',$r.url,$temp)
    Move-Item -LiteralPath $temp -Destination $dest
   }
   $sha=(& $git -C $dest rev-parse HEAD | Select-Object -First 1)
   if($LASTEXITCODE -ne 0 -or $sha -notmatch '^[0-9a-f]{40,64}$'){throw 'Khong xac minh duoc commit.'}
   $results += [pscustomobject]@{name=$r.name;url=$r.url;status='OK';commit=$sha}
  } catch {Write-Warning ("Repo {0}: {1}" -f $r.name,$_.Exception.Message);$results += [pscustomobject]@{name=$r.name;url=$r.url;status='FAILED'}}
 }
 $results | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath (Join-Path $Local 'repos-status.json') -Encoding UTF8
 Write-Status 'Cai npm dependencies cuc bo; npm co the chay lifecycle scripts cua goi chinh thuc.'
 Push-Location $Web
 try {
  if(Test-Path -LiteralPath 'package-lock.json'){Invoke-Checked $npm @('ci','--no-fund','--registry=https://registry.npmjs.org/')}
  else{Invoke-Checked $npm @('install','--no-fund','--registry=https://registry.npmjs.org/')}
  Invoke-Checked $npm @('run','check')
  Invoke-Checked (Join-Path $Web 'node_modules\.bin\wrangler.cmd') @('--version')
 } finally {Pop-Location}
 $missing=@($results | Where-Object {$_.status -ne 'OK'}).Count
 if($missing -gt 0){Write-Warning "$missing repo tham khao tai loi. Frontend build/test da chay; giao Agent xu ly repo con thieu.";exit 2}
 Write-Host 'PASS: Tai repo + build + unit test. Chua ket noi Google/Cloudflare, chua deploy.' -ForegroundColor Green
} catch {Fail $_.Exception.Message;exit 1}
