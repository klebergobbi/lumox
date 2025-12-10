# 🔧 Lumox - Quick Commands Reference

## 📦 Installation

```bash
# Install all dependencies (monorepo)
npm install

# Install backend dependencies only
cd backend && npm install

# Install frontend dependencies only
cd frontend && npm install
```

---

## 🚀 Development

### Start Everything

```bash
# From root - starts both backend and frontend
npm run dev
```

### Start Services Individually

```bash
# Backend (port 3000)
cd backend
npm run start:dev

# Frontend (port 5174)
cd frontend
npm run dev
```

---

## 🐳 Docker Commands

### Infrastructure Only

```bash
# Start PostgreSQL and Redis only
docker-compose up -d postgres redis

# Stop infrastructure
docker-compose down postgres redis

# View logs
docker-compose logs -f postgres
docker-compose logs -f redis
```

### Full Stack

```bash
# Build and start everything
docker-compose up -d --build

# Stop everything
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Rebuild specific service
docker-compose up -d --build backend
docker-compose up -d --build frontend

# View logs
docker-compose logs -f
docker-compose logs -f backend
docker-compose logs -f frontend

# Check running containers
docker-compose ps
```

---

## 🗄️ Database Commands

### Prisma

```bash
cd backend

# Generate Prisma Client
npx prisma generate

# Create migration
npx prisma migrate dev --name migration_name

# Run migrations
npx prisma migrate dev

# Reset database (CAUTION: deletes all data)
npx prisma migrate reset

# Open Prisma Studio (database GUI)
npx prisma studio

# Seed database
npm run prisma:seed

# Format schema
npx prisma format
```

### Direct Database Access

```bash
# PostgreSQL
docker exec -it lumox-postgres psql -U lumox -d lumox_db

# Redis
docker exec -it lumox-redis redis-cli
```

---

## 🏗️ Build Commands

### Backend

```bash
cd backend

# Build for production
npm run build

# Run production build
npm run start:prod

# Watch mode
npm run start:dev

# Debug mode
npm run start:debug
```

### Frontend

```bash
cd frontend

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check
```

---

## 🧪 Testing

### Backend

```bash
cd backend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov

# Run E2E tests
npm run test:e2e
```

---

## 🎨 Code Quality

### Linting

```bash
# Backend
cd backend
npm run lint
npm run lint --fix  # Auto-fix issues

# Frontend
cd frontend
npm run lint
```

### Formatting

```bash
# Backend
cd backend
npm run format

# Frontend
cd frontend
npm run format
```

---

## 🔍 Debugging

### View Application Logs

```bash
# Backend logs
cd backend
npm run start:dev  # Logs appear in terminal

# Docker logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Database Inspection

```bash
# Open Prisma Studio
cd backend
npx prisma studio
# Opens on http://localhost:5555
```

---

## 🌐 API Testing

### Using cURL

```bash
# Register
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'

# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@lumox.com","password":"password123"}'

# Get lessons (with auth)
curl -X GET http://localhost:3000/api/v1/lessons \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Swagger

Open browser: http://localhost:3000/api/docs

---

## 🔄 Common Workflows

### Reset Everything

```bash
# Stop all containers
docker-compose down -v

# Remove node_modules
rm -rf backend/node_modules frontend/node_modules node_modules

# Reinstall dependencies
npm install
cd backend && npm install
cd ../frontend && npm install

# Reset database
cd backend
npx prisma migrate reset

# Start fresh
docker-compose up -d postgres redis
npm run prisma:seed
cd .. && npm run dev
```

### Update Dependencies

```bash
# Check outdated packages
npm outdated

# Update all dependencies
npm update

# Update specific package
npm install package-name@latest

# Update Prisma
cd backend
npm install @prisma/client@latest prisma@latest
npx prisma generate
```

### Create New Migration

```bash
cd backend

# 1. Modify prisma/schema.prisma
# 2. Create migration
npx prisma migrate dev --name add_new_feature

# 3. Update seed if needed
npm run prisma:seed
```

---

## 🚦 Health Checks

```bash
# Check if backend is running
curl http://localhost:3000

# Check if frontend is running
curl http://localhost:5174

# Check database connection
cd backend
npx prisma db pull

# Check Redis
docker exec -it lumox-redis redis-cli ping
# Should return: PONG
```

---

## 📊 Monitoring

### Check Container Stats

```bash
docker stats
```

### Check Container Health

```bash
docker-compose ps
```

### Database Size

```bash
docker exec -it lumox-postgres psql -U lumox -d lumox_db -c "
SELECT
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
"
```

---

## 🧹 Cleanup

```bash
# Stop all containers
docker-compose down

# Remove unused Docker images
docker image prune -a

# Remove unused volumes
docker volume prune

# Clean node_modules
rm -rf node_modules backend/node_modules frontend/node_modules

# Clean build artifacts
rm -rf backend/dist frontend/dist
```

---

## 🎯 Quick Start Checklist

```bash
# ✅ 1. Start infrastructure
docker-compose up -d postgres redis

# ✅ 2. Setup backend
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run prisma:seed

# ✅ 3. Setup frontend
cd ../frontend
npm install

# ✅ 4. Start development
cd ..
npm run dev

# ✅ 5. Open browser
# Frontend: http://localhost:5174
# API Docs: http://localhost:3000/api/docs
```

---

## 🆘 Troubleshooting Commands

```bash
# Port already in use (Windows)
netstat -ano | findstr :3000
netstat -ano | findstr :5174
taskkill /PID <PID> /F

# Port already in use (Linux/Mac)
lsof -ti:3000 | xargs kill -9
lsof -ti:5174 | xargs kill -9

# Docker issues
docker-compose down -v
docker system prune -a
docker-compose up -d --build

# Prisma issues
cd backend
rm -rf node_modules/.prisma
npx prisma generate
npx prisma migrate reset

# Node modules issues
rm -rf node_modules package-lock.json
npm install

# Frontend build issues
cd frontend
rm -rf node_modules dist .vite
npm install
npm run build
```

---

## 📝 Git Commands (First Commit)

```bash
# Initialize repository
git init

# Add all files
git add .

# First commit
git commit -m "feat: initial Lumox platform implementation

- Complete backend with NestJS, Prisma, PostgreSQL
- Frontend with React, Vite, TailwindCSS
- AI integration with Google Gemini
- Authentication with JWT
- Lesson management system
- Docker Compose setup
- Comprehensive documentation"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/lumox.git

# Push to main branch
git push -u origin main
```

---

## 🎓 Learning Commands

```bash
# Explore API endpoints
cd backend
npm run start:dev
# Open: http://localhost:3000/api/docs

# Explore database schema
cd backend
npx prisma studio
# Open: http://localhost:5555

# Explore frontend routes
cd frontend
npm run dev
# Open: http://localhost:5174
```

---

**Quick Reference Guide**
- Backend API: http://localhost:3000
- API Documentation: http://localhost:3000/api/docs
- Frontend App: http://localhost:5174
- Prisma Studio: http://localhost:5555
- PostgreSQL: localhost:5432
- Redis: localhost:6379

**Default Credentials**:
- Admin: admin@lumox.com / password123
- Student: student@lumox.com / password123
