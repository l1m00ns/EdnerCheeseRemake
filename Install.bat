@echo off
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"
title Ascent.wtf - Install

echo.
echo  =========================================
echo   Ascent.wtf - dependency installer
echo  =========================================
echo.

where node >nul 2>nul
if errorlevel 1 goto :node_missing

for /f "tokens=1 delims=." %%A in ('node -p "process.versions.node"') do set "NODE_MAJOR=%%A"
if "!NODE_MAJOR!"=="" goto :node_version
if !NODE_MAJOR! LSS 24 goto :node_version

where npm >nul 2>nul
if errorlevel 1 goto :npm_missing

echo  Node.js detected:
node --version
echo.
echo  Installing project dependencies...
echo.

if exist "package-lock.json" (
  call npm ci
) else (
  call npm install
)

if errorlevel 1 goto :install_failed

echo.
echo  Dependencies installed successfully.
echo  Run Start.bat to open the local storefront.
echo.
pause
exit /b 0

:node_missing
echo  Node.js was not found.
echo.
echo  Install Node.js 24 or newer from:
echo  https://nodejs.org/en/download
echo.
pause
exit /b 1

:node_version
echo  Node.js 24 or newer is required.
echo.
node --version
echo.
echo  Download the current LTS from:
echo  https://nodejs.org/en/download
echo.
pause
exit /b 1

:npm_missing
echo  npm was not found.
echo  Reinstall Node.js 24 or newer, then run this file again.
echo.
pause
exit /b 1

:install_failed
echo.
echo  Dependency installation failed.
echo  Check the messages above, then run Install.bat again.
echo.
pause
exit /b 1
