$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
Write-Host "[spatial-mirror-web] Installing dependencies..." -ForegroundColor Cyan
npm install
if ($LASTEXITCODE -ne 0) {
  Write-Host "npm install failed (exit $LASTEXITCODE)." -ForegroundColor Red
  Read-Host "Press Enter to exit"
  exit $LASTEXITCODE
}
Write-Host ""
Write-Host "Done. Start dev server with: npm run dev" -ForegroundColor Green
Read-Host "Press Enter to close"
