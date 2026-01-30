@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"

echo ===================================================
echo   LETS DO DSA TOGETHER - SERVER STARTUP
echo ===================================================

:: Try to find the local IPv4 address
set "MY_IP=localhost"
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address" ^| findstr /r "[0-9][0-9]*\.[0-9][0-9]*\.[0-9][0-9]*\.[0-9][0-9]*"') do (
    set "temp_ip=%%a"
    set "MY_IP=!temp_ip:~1!"
)

echo.
echo Starting server... 
echo.
echo ---------------------------------------------------
echo YOUR APP IS RUNNING AT:
echo 1. This PC:  http://localhost:3000
echo 2. Others:   http://!MY_IP!:3000
echo ---------------------------------------------------
echo.
echo TIPS:
echo - Make sure your phone is on the SAME Wi-Fi as this PC.
echo - If it still doesn't work, turn off the Windows Firewall temporarily.
echo - DO NOT CLOSE THIS WINDOW or the app will stop!
echo.

netsh advfirewall firewall add rule name="LetsDoDSA Vite" dir=in action=allow protocol=TCP localport=3000
start "" cmd /k "npm run dev"
exit
