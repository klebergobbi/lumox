# 🚀 Lumox - AI-Powered Language Learning Platform

> **Beta Feature**: Personalized AI-generated lessons using Google Gemini

Lumox is a modern, full-stack language learning platform that uses artificial intelligence to create personalized, adaptive lessons tailored to each student's level and learning goals.

## ✨ Features

### Core Features
- 🤖 **AI-Powered Lesson Generation** - Generate custom lessons using Google Gemini AI
- 📚 **Comprehensive Lesson Library** - Browse and filter lessons by language, level, and type
- 🎯 **Adaptive Learning** - Lessons adapt to user's current level and progress
- 💬 **AI Assistant** - Ask questions and get instant help from the AI tutor
- 📊 **Progress Tracking** - Monitor your learning journey with detailed statistics
- 🔥 **Streak System** - Stay motivated with daily learning streaks
- 🏆 **Achievements & Gamification** - Earn points and unlock achievements

### Technical Features
- 🔐 **Secure Authentication** - JWT-based auth with refresh tokens
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile
- ⚡ **Real-time Updates** - Instant feedback and progress updates
- 🎨 **Modern UI** - Beautiful interface with dark mode support
- 🐳 **Docker Support** - Easy deployment with Docker Compose
- 📖 **API Documentation** - Swagger/OpenAPI documentation

## 🏗️ Tech Stack

### Backend
- **Framework**: NestJS (Node.js 20+)
- **Language**: TypeScript
- **Database**: PostgreSQL 15
- **ORM**: Prisma
- **Cache**: Redis
- **Queue**: Bull
- **AI**: Google Gemini API
- **Auth**: JWT + Passport
- **API Docs**: Swagger

### Frontend
- **Framework**: React 18+ with Vite
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand + React Query
- **Routing**: React Router v6
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion

### Infrastructure
- **Containerization**: Docker + Docker Compose
- **Database**: PostgreSQL
- **Cache**: Redis
- **Reverse Proxy**: Nginx

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v20.0.0 or higher
- **npm**: v10.0.0 or higher
- **Docker**: Latest version (optional, for containerized deployment)
- **Docker Compose**: Latest version (optional)
- **Google Gemini API Key**: Get one at [Google AI Studio](https://makersuite.google.com/app/apikey)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
cd c:/projetos/lumox
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Environment Setup

#### Backend Environment

Create `backend/.env` file:

```env
# Application
NODE_ENV=development
PORT=3000
API_PREFIX=api/v1

# Database
DATABASE_URL=postgresql://lumox:lumox_dev_2024@localhost:5432/lumox_db

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRATION=7d
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-in-production
JWT_REFRESH_EXPIRATION=30d

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Google Gemini AI
GEMINI_API_KEY=your-gemini-api-key-here
GEMINI_MODEL=gemini-pro

# CORS
CORS_ORIGIN=http://localhost:5174
```

#### Frontend Environment

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
```

### 4. Start Infrastructure with Docker Compose

```bash
# From the root directory
docker-compose up -d postgres redis

# Check if services are running
docker-compose ps
```

### 5. Database Setup

```bash
cd backend

# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed the database
npm run prisma:seed
```

### 6. Start Development Servers

#### Option A: Start Everything Together (from root)

```bash
# From root directory
npm run dev
```

#### Option B: Start Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 7. Access the Application

- **Frontend**: http://localhost:5174
- **Backend API**: http://localhost:3000
- **API Documentation**: http://localhost:3000/api/docs

### Default Test Accounts

```
Admin:
Email: admin@lumox.com
Password: password123

Student:
Email: student@lumox.com
Password: password123
```

## 🐳 Docker Deployment

### Full Stack with Docker Compose

```bash
# Build and start all services
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

### Services Exposed

- **Frontend**: http://localhost:5174
- **Backend**: http://localhost:3000
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379

## 📁 Project Structure

```
lumox/
├── backend/                 # NestJS Backend
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── seed.ts         # Database seeder
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/       # Authentication
│   │   │   ├── users/      # User management
│   │   │   ├── lessons/    # Lesson CRUD
│   │   │   └── ai/         # AI services (Gemini)
│   │   ├── database/       # Prisma service
│   │   ├── config/         # Configuration
│   │   ├── app.module.ts   # Root module
│   │   └── main.ts         # Entry point
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
├── frontend/                # React Frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   └── ui/         # UI components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── store/          # Zustand stores
│   │   ├── lib/            # Utilities
│   │   ├── App.tsx         # Main app component
│   │   └── main.tsx        # Entry point
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── docker-compose.yml       # Docker orchestration
├── package.json            # Root package.json
└── README.md               # This file
```

## 🔑 Key Features Explained

### AI Lesson Generation

Lumox uses Google Gemini AI to generate personalized lessons:

1. **Navigate to "Generate Lesson"**
2. **Specify parameters**:
   - Topic (e.g., "Business meetings")
   - Language (English, Spanish, French, etc.)
   - Level (A1-C2)
   - Lesson type (Vocabulary, Grammar, Conversation, etc.)
   - Duration (5-60 minutes)
3. **Generate** - AI creates a comprehensive lesson with:
   - Learning objectives
   - Structured content with examples
   - Practice exercises
   - Tips and cultural context

### Lesson System

- **Browse Lessons**: Filter by language, level, type
- **Start Lessons**: Track progress automatically
- **Practice Exercises**: Multiple choice, fill-in-blank, true/false
- **Instant Feedback**: AI-powered explanations

### Progress Tracking

- **Dashboard**: View stats, streaks, and recent lessons
- **User Stats**: Total points, lessons completed, accuracy rate
- **Achievements**: Unlock achievements as you learn

## 📚 API Documentation

Once the backend is running, visit:

- **Swagger UI**: http://localhost:3000/api/docs

### Main Endpoints

**Authentication:**
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/refresh` - Refresh token
- `POST /api/v1/auth/logout` - Logout

**Lessons:**
- `GET /api/v1/lessons` - Get all lessons (with filters)
- `GET /api/v1/lessons/:id` - Get lesson by ID
- `POST /api/v1/lessons/:id/start` - Start a lesson
- `POST /api/v1/lessons/exercises/:id/submit` - Submit exercise answer

**AI:**
- `POST /api/v1/ai/generate-lesson` - Generate lesson with AI
- `POST /api/v1/ai/ask` - Ask question to AI assistant
- `GET /api/v1/ai/study-plan` - Get personalized study plan

**Users:**
- `GET /api/v1/users/profile` - Get user profile
- `PATCH /api/v1/users/profile` - Update profile
- `GET /api/v1/users/stats` - Get user statistics

## 🛠️ Development

### Database Management

```bash
# Generate Prisma Client after schema changes
npm run prisma:generate

# Create a new migration
npm run prisma:migrate

# Open Prisma Studio (database GUI)
npm run prisma:studio

# Reset database (development only)
npx prisma migrate reset

# Seed database
npm run prisma:seed
```

### Code Quality

```bash
# Backend
cd backend
npm run lint          # ESLint
npm run format        # Prettier
npm run test          # Jest tests

# Frontend
cd frontend
npm run lint          # ESLint
npm run type-check    # TypeScript check
```

## 🌍 Supported Languages

Currently supported:
- 🇬🇧 English
- 🇪🇸 Spanish
- 🇫🇷 French
- 🇩🇪 German
- 🇵🇹 Portuguese

## 🔐 Security

- JWT-based authentication with refresh tokens
- Password hashing with bcrypt
- HTTP-only cookies for sensitive data
- CORS configuration
- Input validation with class-validator and Zod
- SQL injection protection via Prisma ORM

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Find process using port 3000 (backend)
lsof -ti:3000 | xargs kill -9

# Find process using port 5174 (frontend)
lsof -ti:5174 | xargs kill -9
```

### Database Connection Issues

```bash
# Restart PostgreSQL container
docker-compose restart postgres

# Check PostgreSQL logs
docker-compose logs postgres
```

### Prisma Issues

```bash
# Regenerate Prisma Client
npx prisma generate

# Reset database
npx prisma migrate reset
```

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👤 Author

**Kleber Cavalcanti**
- Infrastructure Engineer & DevOps Specialist
- 20+ years of experience

## 🙏 Acknowledgments

- **Google Gemini AI** - For powering the lesson generation
- **NestJS** - For the excellent backend framework
- **React** - For the powerful frontend library
- **Prisma** - For the amazing ORM
- **shadcn/ui** - For beautiful UI components

---

**Happy Learning! 🚀📚**

For questions or issues, please open an issue on GitHub.
