@echo off
chcp 65001 >nul
echo ===== Aspirant's Planner - Windows EXE Build =====
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js paoa jayni. Age https://nodejs.org theke LTS version install korun, tarpor abar cholan.
  pause
  exit /b 1
)
call npm install
if errorlevel 1 goto fail
call npm run dist
if errorlevel 1 goto fail
echo.
echo Done! "dist" folder-e .exe file gulo pabenn.
explorer dist
pause
exit /b 0
:fail
echo Build fail hoyeche. Upore error message dekhun.
pause
exit /b 1
