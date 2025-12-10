import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clean existing data
  await prisma.userAchievement.deleteMany();
  await prisma.achievement.deleteMany();
  await prisma.exerciseAttempt.deleteMany();
  await prisma.lessonProgress.deleteMany();
  await prisma.exercise.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.userStats.deleteMany();
  await prisma.refreshToken.deleteMany();
  await prisma.user.deleteMany();

  console.log('✅ Cleaned existing data');

  // Create users
  const hashedPassword = await bcrypt.hash('password123', 10);

  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@lumox.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
      emailVerified: true,
      nativeLanguage: 'pt-BR',
      targetLanguage: 'en',
      currentLevel: 'C1_ADVANCED',
    },
  });

  const studentUser = await prisma.user.create({
    data: {
      email: 'student@lumox.com',
      password: hashedPassword,
      name: 'John Student',
      role: 'STUDENT',
      emailVerified: true,
      nativeLanguage: 'pt-BR',
      targetLanguage: 'en',
      currentLevel: 'B1_INTERMEDIATE',
      learningGoal: 'I want to become fluent in English for my career',
      weeklyGoalMinutes: 300,
      userStats: {
        create: {
          totalPoints: 250,
          currentStreak: 5,
          longestStreak: 12,
          totalTimeMinutes: 180,
          lessonsCompleted: 3,
          exercisesCompleted: 24,
          totalAttempts: 30,
          correctAttempts: 24,
          accuracyRate: 80,
          weeklyGoalProgress: 60,
          weekStartDate: new Date(),
        },
      },
    },
  });

  console.log('✅ Created users');

  // Create sample lesson
  const lesson = await prisma.lesson.create({
    data: {
      title: 'English Greetings and Introductions',
      description: 'Learn basic greetings and how to introduce yourself in English',
      content: {
        introduction: 'Welcome to your first English lesson!',
        sections: [
          {
            title: 'Basic Greetings',
            content: 'Hello, Hi, Good morning, Good afternoon, Good evening',
          },
          {
            title: 'Introductions',
            content: "My name is..., I'm from..., Nice to meet you",
          },
        ],
      },
      language: 'en',
      level: 'A1_BEGINNER',
      type: 'CONVERSATION',
      status: 'PUBLISHED',
      isAiGenerated: false,
      estimatedDuration: 15,
      topics: ['greetings', 'introductions', 'basics'],
      keywords: ['hello', 'hi', 'name', 'meet'],
      createdById: adminUser.id,
      publishedAt: new Date(),
      exercises: {
        create: [
          {
            type: 'MULTIPLE_CHOICE',
            question: 'How do you greet someone in the morning?',
            options: {
              choices: ['Good morning', 'Good night', 'Good afternoon', 'Goodbye'],
            },
            correctAnswer: { answer: 'Good morning' },
            explanation: 'We use "Good morning" to greet people in the morning hours.',
            points: 10,
            orderIndex: 0,
          },
          {
            type: 'FILL_IN_BLANK',
            question: 'My ___ is John.',
            correctAnswer: { answer: 'name' },
            hint: 'What do you tell people when introducing yourself?',
            points: 10,
            orderIndex: 1,
          },
          {
            type: 'TRUE_FALSE',
            question: '"Nice to meet you" is a polite way to greet someone for the first time.',
            correctAnswer: { answer: true },
            explanation: 'This is a common and polite expression when meeting someone new.',
            points: 5,
            orderIndex: 2,
          },
        ],
      },
    },
  });

  console.log('✅ Created sample lesson with exercises');

  // Create achievements
  const achievements = await prisma.achievement.createMany({
    data: [
      {
        code: 'FIRST_LESSON',
        name: 'First Steps',
        description: 'Complete your first lesson',
        icon: '🎯',
        category: 'completion',
        requirement: { type: 'lessons_completed', count: 1 },
        points: 50,
      },
      {
        code: 'STREAK_7',
        name: 'Week Warrior',
        description: 'Maintain a 7-day learning streak',
        icon: '🔥',
        category: 'streak',
        requirement: { type: 'current_streak', days: 7 },
        points: 100,
      },
      {
        code: 'ACCURACY_90',
        name: 'Sharp Shooter',
        description: 'Achieve 90% accuracy on exercises',
        icon: '🎯',
        category: 'accuracy',
        requirement: { type: 'accuracy_rate', percentage: 90 },
        points: 150,
      },
    ],
  });

  console.log('✅ Created achievements');

  console.log(`
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   🌱 Database seeded successfully!                           ║
║                                                               ║
║   👤 Test Accounts:                                          ║
║   • Admin: admin@lumox.com / password123                     ║
║   • Student: student@lumox.com / password123                 ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
  `);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
