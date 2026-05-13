@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ========================================
echo   Spatial Mirror Web - install + dev
echo ========================================
echo.
echo [1/2] npm install ...
call npm install
if errorlevel 1 (
  echo.
  echo npm install failed. Check Node.js is installed: https://nodejs.org/
  pause
  exit /b 1
)
echo.
echo [2/2] npm run dev ...
echo Open http://localhost:3000 in your browser.
echo Press Ctrl+C here to stop the server.
echo.
call npm run dev
pause
