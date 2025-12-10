@echo off
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                                                               ║
echo ║   🚀 LUMOX Frontend - Starting...                            ║
echo ║                                                               ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.

cd frontend

echo [1/3] Checking node_modules...
if not exist "node_modules\" (
    echo.
    echo ⚠️  node_modules not found. Installing dependencies...
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo ❌ Failed to install dependencies
        pause
        exit /b 1
    )
) else (
    echo ✅ Dependencies already installed
)

echo.
echo [2/3] Checking .env file...
if not exist ".env" (
    echo ⚠️  .env not found. Creating from .env.example...
    copy .env.example .env
) else (
    echo ✅ .env file exists
)

echo.
echo [3/3] Starting development server...
echo.
echo ═══════════════════════════════════════════════════════════════
echo   Frontend will be available at: http://localhost:5174
echo   Press Ctrl+C to stop the server
echo ═══════════════════════════════════════════════════════════════
echo.

call npm run dev

pause
