@echo off
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                                                               ║
echo ║   🚀 LUMOX Backend - Starting...                             ║
echo ║                                                               ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.

cd backend

echo [1/4] Checking node_modules...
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
echo [2/4] Checking .env file...
if not exist ".env" (
    echo ⚠️  .env not found. Creating from .env.example...
    copy .env.example .env
    echo.
    echo ⚠️  IMPORTANT: Edit backend/.env and add your GEMINI_API_KEY
    echo.
) else (
    echo ✅ .env file exists
)

echo.
echo [3/4] Generating Prisma Client...
call npx prisma generate
if errorlevel 1 (
    echo.
    echo ❌ Failed to generate Prisma client
    pause
    exit /b 1
)

echo.
echo [4/4] Starting development server...
echo.
echo ═══════════════════════════════════════════════════════════════
echo   Backend API: http://localhost:3000
echo   API Docs: http://localhost:3000/api/docs
echo   Press Ctrl+C to stop the server
echo ═══════════════════════════════════════════════════════════════
echo.

call npm run start:dev

pause
