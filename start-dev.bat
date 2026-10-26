@echo off
echo ========================================================
echo   Starting Priyash Pagare's Mascot Portfolio Dev Server
echo ========================================================
echo.
cd /d "%~dp0"
echo Opening http://localhost:3000 in your browser...
start http://localhost:3000
npm run dev
pause
