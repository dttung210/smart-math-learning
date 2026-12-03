$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
$Web = Join-Path $Root 'web'
$Repos = Join-Path $Root 'references\repos'
$Local = Join-Path $Root '.local'
function Refresh-ToolPath {
 $parts = @($env:Path,[Environment]::GetEnvironmentVariable('Path','Machine'),[Environment]::GetEnvironmentVariable('Path','User'))
 if ($env:ProgramFiles) { $parts += (Join-Path $env:ProgramFiles 'nodejs'); $parts += (Join-Path $env:ProgramFiles 'Git\cmd') }
 if ($env:LOCALAPPDATA) { $parts += (Join-Path $env:LOCALAPPDATA 'Microsoft\WindowsApps'); $parts += (Join-Path $env:LOCALAPPDATA 'Programs\Git\cmd') }
 $env:Path = (($parts -join ';') -split ';' | Where-Object { $_ } | Select-Object -Unique) -join ';'
}
function Find-Tool([string]$name) {
 $cmd = Get-Command $name -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
 if ($cmd) { return $cmd.Source }; return $null
}
function Invoke-Checked([string]$program,[string[]]$arguments) {
 & $program @arguments | Out-Host
 if ($LASTEXITCODE -ne 0) { throw "Command failed ($LASTEXITCODE): $program" }
}
function Ensure-Dir([string]$path) { New-Item -Path $path -ItemType Directory -Force | Out-Null }
function Write-Status([string]$message) { Write-Host $message -ForegroundColor Cyan }
function Fail([string]$message) { Write-Host "LOI: $message" -ForegroundColor Red }
Refresh-ToolPath
