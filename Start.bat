@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title Ascent.wtf - Local preview

echo.
echo  =========================================
echo   Ascent.wtf - local preview
echo  =========================================
echo.

if not exist "node_modules" (
  echo  Dependencies are not installed.
  echo  Run Install.bat first, then start the site again.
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

echo  Starting the development server...
echo  Open http://localhost:3000 in your browser.
echo  Press Ctrl+C to stop the server.
echo.

call npm run dev
if errorlevel 1 (
  echo.
  echo  The development server stopped with an error.
  echo.
  pause
  exit /b 1
)

echo.
pause
exit /b 0
