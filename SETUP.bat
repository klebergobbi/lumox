@echo off
cls
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                                                               ║
echo ║   🎯 LUMOX - Complete Setup                                  ║
echo ║   AI-Powered Language Learning Platform                      ║
echo ║                                                               ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.

echo This script will:
echo   1. Start Docker infrastructure (PostgreSQL + Redis)
echo   2. Install backend dependencies
echo   3. Setup database with Prisma
echo   4. Install frontend dependencies
echo   5. Create environment files
echo.

pause

echo.
echo ═══════════════════════════════════════════════════════════════
echo   STEP 1: Starting Docker Infrastructure
echo ═══════════════════════════════════════════════════════════════
echo.

docker-compose up -d postgres redis
if errorlevel 1 (
    echo.
    echo ❌ Failed to start Docker services
    echo Make sure Docker Desktop is running
    pause
    exit /b 1
)

echo ✅ Docker services started
timeout /t 5 /nobreak >nul

echo.
echo ═══════════════════════════════════════════════════════════════
echo   STEP 2: Backend Setup
echo ═══════════════════════════════════════════════════════════════
echo.

cd backend

echo Installing backend dependencies...
call npm install
if errorlevel 1 (
    echo ❌ Failed to install backend dependencies
    cd ..
    pause
    exit /b 1
)

echo.
echo Creating .env file...
if not exist ".env" (
    copy .env.example .env
    echo ⚠️  CREATED: backend/.env
    echo ⚠️  ACTION REQUIRED: Edit backend/.env and add your GEMINI_API_KEY
    echo    Get your key at: https://makersuite.google.com/app/apikey
    echo.
)

echo.
echo Generating Prisma Client...
call npx prisma generate
if errorlevel 1 (
    echo ❌ Failed to generate Prisma client
    cd ..
    pause
    exit /b 1
)

echo.
echo Running database migrations...
call npx prisma migrate dev --name init
if errorlevel 1 (
    echo ⚠️  Migration may have failed, but continuing...
)

echo.
echo Seeding database...
call npm run prisma:seed
if errorlevel 1 (
    echo ⚠️  Seed may have failed, but continuing...
)

cd ..

echo.
echo ═══════════════════════════════════════════════════════════════
echo   STEP 3: Frontend Setup
echo ═══════════════════════════════════════════════════════════════
echo.

cd frontend

echo Installing frontend dependencies...
call npm install
if errorlevel 1 (
    echo ❌ Failed to install frontend dependencies
    cd ..
    pause
    exit /b 1
)

echo.
echo Creating .env file...
if not exist ".env" (
    copy .env.example .env
    echo ✅ Created frontend/.env
)

cd ..

echo.
echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                                                               ║
echo ║   ✅ Setup Complete!                                          ║
echo ║                                                               ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.
echo Next steps:
echo.
echo   1. Edit backend/.env and add your GEMINI_API_KEY
echo.
echo   2. Start the backend:
echo      START_BACKEND.bat
echo.
echo   3. Start the frontend (in another terminal):
echo      START_FRONTEND.bat
echo.
echo   4. Access the application:
echo      Frontend: http://localhost:5174
echo      API Docs: http://localhost:3000/api/docs
echo.
echo   5. Login with:
echo      Email: admin@lumox.com
echo      Password: password123
echo.
echo.
pause
