@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

echo.
echo ==============================================================
echo   Updating FluentForge (No Git or winget needed)
echo ==============================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js 22 LTS is required. Please install it from https://nodejs.org/ first.
  start "" "https://nodejs.org/"
  pause
  exit /b 1
)

node -e "const major = Number(process.versions.node.split('.')[0]); process.exit(major >= 22 ? 0 : 1);"
if errorlevel 1 (
  echo [ERROR] FluentForge requires Node.js 22 or newer.
  node -v
  start "" "https://nodejs.org/"
  pause
  exit /b 1
)

node scripts\update-app.mjs
echo.
pause
endlocal
