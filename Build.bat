@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title Ascent.wtf - Build

echo.
echo  =========================================
echo   Ascent.wtf - production build
echo  =========================================
echo.

if not exist "node_modules" (
  echo  Dependencies are not installed.
  echo  Run Install.bat first, then run Build.bat again.
  echo.
  pause
  exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
  echo  Node.js was not found. Install Node.js 24 or newer.
  echo.
  pause
  exit /b 1
)

echo  Building the production output...
echo.

call npm run build
if errorlevel 1 (
  echo.
  echo  Build failed. Check the messages above.
  echo.
  pause
  exit /b 1
)

echo.
echo  Build complete. Start the production server with:
echo    npm run start
echo.
pause
exit /b 0
