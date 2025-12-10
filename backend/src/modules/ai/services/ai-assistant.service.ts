import { Injectable, Logger } from '@nestjs/common';
import { GeminiService } from './gemini.service';
import { PrismaService } from '../../../database/prisma.service';
import { AskQuestionDto } from '../dto/ask-question.dto';

@Injectable()
export class AiAssistantService {
  private readonly logger = new Logger(AiAssistantService.name);

  constructor(
    private readonly geminiService: GeminiService,
    private readonly prisma: PrismaService,
  ) {}

  async answerQuestion(userId: string, dto: AskQuestionDto) {
    this.logger.log(`User ${userId} asked: ${dto.question}`);

    // Get user context
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        currentLevel: true,
        targetLanguage: true,
        nativeLanguage: true,
      },
    });

    // Get lesson context if provided
    let lessonContext = '';
    if (dto.lessonId) {
      const lesson = await this.prisma.lesson.findUnique({
        where: { id: dto.lessonId },
        select: { title: true, description: true, content: true },
      });

      if (lesson) {
        lessonContext = `
Current Lesson: ${lesson.title}
Description: ${lesson.description}
`;
      }
    }

    const prompt = `
You are a helpful language learning assistant. Answer the student's question clearly and concisely.

Student Information:
- Learning: ${user?.targetLanguage || dto.language || 'English'}
- Native Language: ${user?.nativeLanguage || 'Portuguese'}
- Level: ${user?.currentLevel || 'Intermediate'}

${lessonContext}

Student's Question:
${dto.question}

Provide a clear, educational answer that:
1. Directly addresses the question
2. Includes examples when helpful
3. Is appropriate for their level
4. Encourages further learning
5. Is friendly and supportive

Answer:
`;

    const answer = await this.geminiService.generateText(prompt);

    this.logger.log(`Generated answer (${answer.length} chars)`);

    return {
      question: dto.question,
      answer,
      context: lessonContext ? { lessonId: dto.lessonId } : null,
    };
  }

  async getFeedback(userId: string, exerciseAttempt: any) {
    this.logger.log(`Generating feedback for user ${userId}`);

    const prompt = `
You are a supportive language teacher providing feedback on a student's exercise attempt.

Exercise Question:
${exerciseAttempt.question}

Student's Answer:
${JSON.stringify(exerciseAttempt.userAnswer)}

Correct Answer:
${JSON.stringify(exerciseAttempt.correctAnswer)}

Was Correct: ${exerciseAttempt.isCorrect}

Provide constructive feedback that:
1. Acknowledges what they did well
2. Explains why the answer is correct/incorrect
3. Provides a tip for improvement if incorrect
4. Encourages continued learning

Keep it brief (2-3 sentences) and positive.

Feedback:
`;

    const feedback = await this.geminiService.generateText(prompt);

    return {
      feedback,
      isCorrect: exerciseAttempt.isCorrect,
      pointsEarned: exerciseAttempt.pointsEarned,
    };
  }

  async generateStudyPlan(userId: string) {
    this.logger.log(`Generating study plan for user ${userId}`);

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        userStats: true,
        lessonProgress: {
          include: { lesson: true },
          orderBy: { lastAccessedAt: 'desc' },
          take: 10,
        },
      },
    });

    const prompt = `
You are an expert language learning advisor creating a personalized study plan.

Student Profile:
- Target Language: ${user?.targetLanguage || 'English'}
- Current Level: ${user?.currentLevel || 'Intermediate'}
- Learning Goal: ${user?.learningGoal || 'General fluency'}
- Weekly Goal: ${user?.weeklyGoalMinutes || 60} minutes
- Current Streak: ${user?.userStats?.currentStreak || 0} days
- Lessons Completed: ${user?.userStats?.lessonsCompleted || 0}
- Accuracy Rate: ${user?.userStats?.accuracyRate || 0}%

Recent Lessons:
${user?.lessonProgress?.map(p => `- ${p.lesson.title} (${p.status})`).join('\n') || 'No recent lessons'}

Create a personalized 7-day study plan in JSON format:
{
  "overview": "Brief assessment and goals",
  "weeklySchedule": [
    {
      "day": 1,
      "focus": "Focus area for the day",
      "activities": ["Activity 1", "Activity 2"],
      "estimatedTime": 30
    }
  ],
  "recommendations": ["Tip 1", "Tip 2"],
  "milestones": ["Goal 1", "Goal 2"]
}

Consider:
- Their current level and goal
- Balance between different skills (reading, writing, speaking, listening)
- Gradual difficulty increase
- Realistic time commitments
- Areas for improvement based on accuracy rate
`;

    return this.geminiService.generateStructuredContent(prompt);
  }
}
