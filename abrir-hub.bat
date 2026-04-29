@echo off
setlocal
powershell -ExecutionPolicy Bypass -File "%~dp0scripts\open-hub.ps1"
if errorlevel 1 (
  echo.
  echo Falha ao iniciar o Game Hub.
  pause
  exit /b 1
)
