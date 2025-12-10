import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { LanguageLevel, LessonType, LessonStatus } from '@prisma/client';

@Injectable()
export class LessonsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateLessonDto) {
    return this.prisma.lesson.create({
      data: {
        title: dto.title,
        description: dto.description,
        content: dto.content,
        language: dto.language,
        level: dto.level as LanguageLevel,
        type: dto.type as LessonType,
        estimatedDuration: dto.estimatedDuration ?? 15,
        topics: dto.topics ?? [],
        keywords: dto.keywords ?? [],
        createdById: userId,
        status: LessonStatus.DRAFT,
      },
      include: {
        createdBy: {
          select: { id: true, name: true, email: true },
        },
      },
    });
  }

  async findAll(filters?: {
    language?: string;
    level?: string;
    type?: string;
    status?: string;
    search?: string;
  }) {
    const where: any = {};

    if (filters?.language) where.language = filters.language;
    if (filters?.level) where.level = filters.level;
    if (filters?.type) where.type = filters.type;
    if (filters?.status) where.status = filters.status;
    else where.status = 'PUBLISHED';

    if (filters?.search) {
      where.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
        { topics: { hasSome: [filters.search] } },
        { keywords: { hasSome: [filters.search] } },
      ];
    }

    return this.prisma.lesson.findMany({
      where,
      include: {
        createdBy: {
          select: { id: true, name: true },
        },
        _count: {
          select: { exercises: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, userId?: string) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
      include: {
        exercises: {
          orderBy: { orderIndex: 'asc' },
        },
        createdBy: {
          select: { id: true, name: true },
        },
      },
    });

    if (!lesson) {
      throw new NotFoundException('Lesson not found');
    }

    if (userId) {
      const progress = await this.prisma.lessonProgress.findUnique({
        where: {
          userId_lessonId: {
            userId,
            lessonId: id,
          },
        },
      });

      return { ...lesson, userProgress: progress };
    }

    return lesson;
  }

  async update(id: string, userId: string, dto: Partial<CreateLessonDto>) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
    });

    if (!lesson) {
      throw new NotFoundException('Lesson not found');
    }

    if (lesson.createdById !== userId) {
      throw new ForbiddenException('You can only update your own lessons');
    }

    const updateData: any = {};
    if (dto.title !== undefined) updateData.title = dto.title;
    if (dto.description !== undefined) updateData.description = dto.description;
    if (dto.content !== undefined) updateData.content = dto.content;
    if (dto.language !== undefined) updateData.language = dto.language;
    if (dto.level !== undefined) updateData.level = dto.level as LanguageLevel;
    if (dto.type !== undefined) updateData.type = dto.type as LessonType;
    if (dto.estimatedDuration !== undefined) updateData.estimatedDuration = dto.estimatedDuration;
    if (dto.topics !== undefined) updateData.topics = dto.topics;
    if (dto.keywords !== undefined) updateData.keywords = dto.keywords;

    return this.prisma.lesson.update({
      where: { id },
      data: updateData,
    });
  }

  async delete(id: string, userId: string) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
    });

    if (!lesson) {
      throw new NotFoundException('Lesson not found');
    }

    if (lesson.createdById !== userId) {
      throw new ForbiddenException('You can only delete your own lessons');
    }

    await this.prisma.lesson.delete({ where: { id } });

    return { message: 'Lesson deleted successfully' };
  }

  async publish(id: string, userId: string) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
    });

    if (!lesson) {
      throw new NotFoundException('Lesson not found');
    }

    if (lesson.createdById !== userId) {
      throw new ForbiddenException('You can only publish your own lessons');
    }

    return this.prisma.lesson.update({
      where: { id },
      data: {
        status: LessonStatus.PUBLISHED,
        publishedAt: new Date(),
      },
    });
  }

  async startLesson(userId: string, lessonId: string) {
    let progress = await this.prisma.lessonProgress.findUnique({
      where: {
        userId_lessonId: {
          userId,
          lessonId,
        },
      },
    });

    if (progress) {
      return this.prisma.lessonProgress.update({
        where: { id: progress.id },
        data: {
          lastAccessedAt: new Date(),
          status: progress.status === 'NOT_STARTED' ? 'IN_PROGRESS' : progress.status,
          startedAt: progress.startedAt || new Date(),
        },
      });
    }

    return this.prisma.lessonProgress.create({
      data: {
        userId,
        lessonId,
        status: 'IN_PROGRESS',
        startedAt: new Date(),
      },
    });
  }

  async submitExercise(userId: string, exerciseId: string, userAnswer: any) {
    const exercise = await this.prisma.exercise.findUnique({
      where: { id: exerciseId },
      include: { lesson: true },
    });

    if (!exercise) {
      throw new NotFoundException('Exercise not found');
    }

    const isCorrect = this.checkAnswer(exercise.correctAnswer, userAnswer);
    const pointsEarned = isCorrect ? exercise.points : 0;

    const attempt = await this.prisma.exerciseAttempt.create({
      data: {
        userId,
        exerciseId,
        userAnswer,
        isCorrect,
        pointsEarned,
        timeSpentSeconds: userAnswer.timeSpent || 0,
      },
    });

    await this.updateUserStats(userId, isCorrect, pointsEarned);

    return {
      ...attempt,
      correctAnswer: isCorrect ? null : exercise.correctAnswer,
      explanation: exercise.explanation,
    };
  }

  private checkAnswer(correctAnswer: any, userAnswer: any): boolean {
    const correct = JSON.stringify(correctAnswer).toLowerCase();
    const user = JSON.stringify(userAnswer.answer).toLowerCase();
    return correct === user;
  }

  private async updateUserStats(userId: string, isCorrect: boolean, pointsEarned: number) {
    const stats = await this.prisma.userStats.findUnique({
      where: { userId },
    });

    if (stats) {
      const newTotalAttempts = stats.totalAttempts + 1;
      const newCorrectAttempts = stats.correctAttempts + (isCorrect ? 1 : 0);
      const newAccuracyRate = (newCorrectAttempts / newTotalAttempts) * 100;

      await this.prisma.userStats.update({
        where: { userId },
        data: {
          totalPoints: { increment: pointsEarned },
          totalAttempts: newTotalAttempts,
          correctAttempts: newCorrectAttempts,
          accuracyRate: newAccuracyRate,
          exercisesCompleted: { increment: 1 },
          lastActivityAt: new Date(),
        },
      });
    }
  }
}
