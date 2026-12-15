@echo off
cd /d "%~dp0"
echo ============================================
echo   Local preview server for the portfolio site
echo   URL: http://127.0.0.1:8080/index.html
echo   Keep this window OPEN while browsing.
echo   Close this window to stop the server.
echo ============================================

set "PYEXE="
if exist "%USERPROFILE%\.workbuddy\binaries\python\versions\3.13.12\python.exe" set "PYEXE=%USERPROFILE%\.workbuddy\binaries\python\versions\3.13.12\python.exe"
if not defined PYEXE (
  where python >nul 2>&1
  if not errorlevel 1 set "PYEXE=python"
)
if not defined PYEXE (
  echo [ERROR] Python not found. Please install Python or run with a local server.
  pause
  exit /b 1
)

rem Open the browser after 2 seconds, so the server is already listening
start "" /min "%PYEXE%" -c "import time,webbrowser;time.sleep(2);webbrowser.open('http://127.0.0.1:8080/index.html')"

echo Server is starting at http://127.0.0.1:8080/index.html ...
"%PYEXE%" -m http.server 8080
pause
