@echo off
REM Convenience wrapper to run the PowerShell start script from Explorer or cmd
powershell -NoExit -ExecutionPolicy Bypass -File "%~dp0start.ps1" %*
