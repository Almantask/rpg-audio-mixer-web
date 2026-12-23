$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot\..\..\..\..

if (-not (Test-Path "package.json")) {
    Write-Error "package.json not found."
    exit 1
}

Remove-Item -Recurse -Force -ErrorAction SilentlyContinue dist, node_modules\.vite, node_modules\.cache
exit 0
