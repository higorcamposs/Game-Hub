@echo off
setlocal
powershell -ExecutionPolicy Bypass -File "%~dp0scripts\build-hub.ps1"
if errorlevel 1 (
  echo.
  echo Falha ao gerar a build do Game Hub.
  pause
  exit /b 1
)
echo.
echo Build finalizada com sucesso.
pause
