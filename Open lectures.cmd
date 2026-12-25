@echo off
cd /d "%~dp0"
if not exist node_modules\katex (
  echo Full rendering needs: npm install --ignore-scripts
)
node server.js --build
if errorlevel 1 (
  pause
  exit /b 1
)
start "" "%~dp0reader.html"
