@echo off
setlocal

REM Inicia Conjuntos.cl en localhost usando solo Node.js.
REM Uso: start-local.bat [puerto]

set PORT=%1
if "%PORT%"=="" set PORT=5173

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js no esta instalado.
    echo Descarga Node.js desde https://nodejs.org/
    pause
    exit /b 1
)

echo.
echo Iniciando Conjuntos.cl en localhost...
echo URL publica: http://localhost:%PORT%
echo Admin local: http://localhost:%PORT%/admin/panel?access_token=local-dev-token
echo.
echo Presiona Ctrl+C para detener.
echo.

set PORT=%PORT%
node server-local.js

endlocal
