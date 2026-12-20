@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

echo.
echo ==============================================================
echo   FluentForge — Local Cambridge English Coursebook (A2 -^> B1)
echo ==============================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js 22 LTS is not installed yet.
  echo Opening https://nodejs.org/ — install the LTS version, restart this window, and double-click Start-FluentForge.bat again.
  start "" "https://nodejs.org/"
  pause
  exit /b 1
)

node -e "const major = Number(process.versions.node.split('.')[0]); process.exit(major >= 22 ? 0 : 1);"
if errorlevel 1 (
  echo [ERROR] FluentForge requires Node.js 22 or newer.
  node -v
  echo Please install Node.js 22 LTS from https://nodejs.org/ and try again.
  start "" "https://nodejs.org/"
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo First-time setup: installing required packages...
  call npm.cmd install
  if errorlevel 1 (
    echo [ERROR] npm install failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)

if not exist "apps\server\dist\index.js" goto :do_build
if not exist "apps\web\dist\index.html" goto :do_build
goto :launch

:do_build
echo Building FluentForge for your laptop (one-time per update)...
call npm.cmd run build
if errorlevel 1 (
  echo [ERROR] Build failed. See the message above.
  pause
  exit /b 1
)

:launch
echo.
echo Starting FluentForge on http://127.0.0.1:4321 ...
echo Keep this window open while studying.
echo To stop FluentForge later, close this window or press Ctrl+C.
echo.

start "" /b cmd /c "timeout /t 2 /nobreak >nul && start http://127.0.0.1:4321"
node --disable-warning=ExperimentalWarning apps\server\dist\index.js
if errorlevel 1 (
  echo.
  echo FluentForge stopped with an error.
  pause
)
endlocal
