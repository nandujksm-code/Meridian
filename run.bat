@echo off
rem Starts Meridian and opens it in your browser. Double-click, or run "run.bat" from a terminal.
rem Close this window (or press Ctrl+C) to stop it.
cd /d "%~dp0"

where node >nul 2>nul || (
  echo Node.js is not installed. Get it from https://nodejs.org/ and try again.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installing dependencies, first run only...
  call npm install --no-audit --no-fund || (pause & exit /b 1)
)

echo Starting Meridian on http://localhost:3200
node node_modules\vite\bin\vite.js --open
