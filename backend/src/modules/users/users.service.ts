import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        avatar: true,
        nativeLanguage: true,
        targetLanguage: true,
        currentLevel: true,
        learningGoal: true,
        weeklyGoalMinutes: true,
        emailVerified: true,
        createdAt: true,
        userStats: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async updateProfile(userId: string, data: any) {
    return this.prisma.user.update({
      where: { id: userId },
      data,
      select: {
        id: true,
        email: true,
        name: true,
        avatar: true,
        nativeLanguage: true,
        targetLanguage: true,
        currentLevel: true,
        learningGoal: true,
        weeklyGoalMinutes: true,
      },
    });
  }

  async getStats(userId: string) {
    const stats = await this.prisma.userStats.findUnique({
      where: { userId },
    });

    if (!stats) {
      throw new NotFoundException('User stats not found');
    }

    return stats;
  }
}
