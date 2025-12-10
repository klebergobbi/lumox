import { Controller, Post, Body, UseGuards, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { LessonGeneratorService } from './services/lesson-generator.service';
import { AiAssistantService } from './services/ai-assistant.service';
import { GenerateLessonDto } from './dto/generate-lesson.dto';
import { AskQuestionDto } from './dto/ask-question.dto';

@ApiTags('ai')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@Controller('ai')
export class AiController {
  constructor(
    private readonly lessonGenerator: LessonGeneratorService,
    private readonly aiAssistant: AiAssistantService,
  ) {}

  @Post('generate-lesson')
  @ApiOperation({ summary: 'Generate a personalized lesson using AI' })
  @ApiResponse({ status: 201, description: 'Lesson generated successfully' })
  @ApiResponse({ status: 400, description: 'Invalid parameters' })
  async generateLesson(@Body() dto: GenerateLessonDto, @CurrentUser() user: any) {
    return this.lessonGenerator.generateLesson(dto);
  }

  @Post('ask')
  @ApiOperation({ summary: 'Ask a question to the AI assistant' })
  @ApiResponse({ status: 200, description: 'Question answered successfully' })
  async askQuestion(@Body() dto: AskQuestionDto, @CurrentUser() user: any) {
    return this.aiAssistant.answerQuestion(user.id, dto);
  }

  @Get('study-plan')
  @ApiOperation({ summary: 'Generate a personalized study plan' })
  @ApiResponse({ status: 200, description: 'Study plan generated successfully' })
  async getStudyPlan(@CurrentUser() user: any) {
    return this.aiAssistant.generateStudyPlan(user.id);
  }

  @Post('feedback')
  @ApiOperation({ summary: 'Get AI feedback on exercise attempt' })
  async getFeedback(@Body() exerciseAttempt: any, @CurrentUser() user: any) {
    return this.aiAssistant.getFeedback(user.id, exerciseAttempt);
  }
}
