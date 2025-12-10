import { Module } from '@nestjs/common';
import { AiController } from './ai.controller';
import { GeminiService } from './services/gemini.service';
import { LessonGeneratorService } from './services/lesson-generator.service';
import { AiAssistantService } from './services/ai-assistant.service';

@Module({
  controllers: [AiController],
  providers: [GeminiService, LessonGeneratorService, AiAssistantService],
  exports: [GeminiService, LessonGeneratorService, AiAssistantService],
})
export class AiModule {}
