@echo off
echo ========================================
echo    KEYBOARD LOGGER (ADMIN MODE)
echo ========================================
echo.
echo Requesting Administrator privileges...
echo This is required for global keyboard monitoring
echo.

powershell -Command "Start-Process cmd -ArgumentList '/c cd /d \"%~dp0\" && echo Starting keyboard logger with Administrator privileges... && echo Log file: keystrokes.txt && echo Press CTRL+C to stop logging && echo. && node index.js && echo. && echo Keyboard logger stopped. && pause' -Verb RunAs"