@echo off
setlocal
powershell -ExecutionPolicy Bypass -File "%~dp0scripts\install-hub.ps1"
if errorlevel 1 (
  echo.
  echo Falha na instalacao do Game Hub.
  pause
  exit /b 1
)
echo.
echo Instalacao finalizada com sucesso.
pause
