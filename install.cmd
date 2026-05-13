@echo off
cd /d "%~dp0"
echo [spatial-mirror-web] Installing dependencies...
call npm install
if errorlevel 1 (
  echo npm install failed.
  pause
  exit /b 1
)
echo.
echo Done. Start dev server with:
echo   npm run dev
echo.
pause
