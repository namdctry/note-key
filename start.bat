@echo off
echo ========================================
echo       KEYBOARD LOGGER STARTUP
echo ========================================
echo.
echo Starting keyboard logger...
echo Log file: keystrokes.txt
echo Press CTRL+C to stop logging
echo.

cd /d "%~dp0"
node index.js

echo.
echo Keyboard logger stopped.
pause