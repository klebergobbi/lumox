import { Injectable, Logger } from '@nestjs/common';
import { GeminiService } from './gemini.service';
import { GenerateLessonDto } from '../dto/generate-lesson.dto';

@Injectable()
export class LessonGeneratorService {
  private readonly logger = new Logger(LessonGeneratorService.name);

  constructor(private readonly geminiService: GeminiService) {}

  async generateLesson(dto: GenerateLessonDto) {
    this.logger.log(`Generating ${dto.type} lesson for ${dto.language} at ${dto.level} level`);

    const prompt = this.buildLessonPrompt(dto);
    const generatedContent = await this.geminiService.generateStructuredContent(prompt);

    // Structure the lesson content
    const lesson = {
      title: generatedContent.title || `${dto.topic} - ${dto.type}`,
      description: generatedContent.description || `Learn about ${dto.topic}`,
      content: generatedContent.content || this.createFallbackContent(dto),
      exercises: generatedContent.exercises || this.createFallbackExercises(dto),
      metadata: {
        language: dto.language,
        level: dto.level,
        type: dto.type,
        topic: dto.topic,
        estimatedDuration: dto.duration || 15,
        keywords: dto.keywords || [dto.topic],
        isAiGenerated: true,
        generationPrompt: prompt,
      },
    };

    this.logger.log(`Lesson generated successfully: ${lesson.title}`);

    return lesson;
  }

  async generateExercises(lessonContext: string, count: number = 5, level: string) {
    const prompt = `
You are an expert language learning content creator. Generate ${count} diverse exercises for the following lesson content.

Lesson Context:
${lessonContext}

Level: ${level}

Generate exercises in the following JSON format:
{
  "exercises": [
    {
      "type": "MULTIPLE_CHOICE" | "FILL_IN_BLANK" | "TRUE_FALSE" | "MATCHING" | "OPEN_ENDED",
      "question": "The question text",
      "options": { "choices": ["option1", "option2", "option3", "option4"] },
      "correctAnswer": { "answer": "correct answer" },
      "explanation": "Why this is the correct answer",
      "hint": "Optional hint for the student",
      "points": 10
    }
  ]
}

Requirements:
- Mix different exercise types
- Ensure questions test understanding, not just memorization
- Provide clear, helpful explanations
- Match difficulty to the ${level} level
- Make exercises engaging and practical
`;

    const result = await this.geminiService.generateStructuredContent(prompt);
    return result.exercises || [];
  }

  async adaptLesson(lessonContent: any, userLevel: string, weakAreas: string[]) {
    this.logger.log(`Adapting lesson for user level: ${userLevel}, weak areas: ${weakAreas.join(', ')}`);

    const prompt = `
You are an expert adaptive learning system. Modify the following lesson to better suit a student at ${userLevel} level who struggles with: ${weakAreas.join(', ')}.

Current Lesson:
${JSON.stringify(lessonContent, null, 2)}

Adapt the lesson by:
1. Adjusting difficulty to match ${userLevel}
2. Adding extra focus on weak areas: ${weakAreas.join(', ')}
3. Providing more scaffolding and examples
4. Including targeted practice exercises

Return the adapted lesson in the same JSON format.
`;

    return this.geminiService.generateStructuredContent(prompt);
  }

  private buildLessonPrompt(dto: GenerateLessonDto): string {
    return `
You are an expert language teacher creating an engaging ${dto.type} lesson about "${dto.topic}" for ${dto.language} learners at ${dto.level} level.

Level Details:
- A1_BEGINNER: Complete beginner, basic words and phrases
- A2_ELEMENTARY: Basic communication, simple sentences
- B1_INTERMEDIATE: Can handle most everyday situations
- B2_UPPER_INTERMEDIATE: Can understand complex texts
- C1_ADVANCED: Can express ideas fluently
- C2_PROFICIENT: Near-native proficiency

Create a comprehensive lesson with the following JSON structure:
{
  "title": "Engaging lesson title",
  "description": "Clear description of what students will learn",
  "content": {
    "introduction": "Hook students with an engaging introduction",
    "objectives": ["Objective 1", "Objective 2", "Objective 3"],
    "sections": [
      {
        "title": "Section title",
        "content": "Detailed explanation with examples",
        "examples": ["Example 1", "Example 2"],
        "tips": ["Helpful tip"]
      }
    ],
    "summary": "Recap of key learnings",
    "additionalResources": ["Resource 1", "Resource 2"]
  },
  "exercises": [
    {
      "type": "MULTIPLE_CHOICE",
      "question": "Question text",
      "options": { "choices": ["A", "B", "C", "D"] },
      "correctAnswer": { "answer": "A" },
      "explanation": "Why this is correct",
      "points": 10,
      "orderIndex": 0
    }
  ]
}

Requirements:
- Match content difficulty to ${dto.level}
- Focus on ${dto.type} type content
- Duration: approximately ${dto.duration || 15} minutes
- ${dto.keywords ? `Include these keywords: ${dto.keywords.join(', ')}` : ''}
- Make it practical and engaging
- Include cultural context where relevant
- Provide clear examples
- Create 5-7 varied exercises that test different skills
`;
  }

  private createFallbackContent(dto: GenerateLessonDto): any {
    return {
      introduction: `Welcome to this ${dto.type} lesson about ${dto.topic}!`,
      objectives: [
        `Understand key concepts about ${dto.topic}`,
        `Practice ${dto.type} skills at ${dto.level} level`,
        `Build confidence in using ${dto.language}`,
      ],
      sections: [
        {
          title: dto.topic,
          content: `This is a ${dto.type} focused lesson designed for ${dto.level} learners.`,
          examples: [],
          tips: [`Practice regularly`, `Don't be afraid to make mistakes`],
        },
      ],
      summary: `You've completed the lesson on ${dto.topic}!`,
      additionalResources: [],
    };
  }

  private createFallbackExercises(dto: GenerateLessonDto): any[] {
    return [
      {
        type: 'MULTIPLE_CHOICE',
        question: `What is the main topic of this lesson?`,
        options: { choices: [dto.topic, 'Other topic', 'Different topic', 'Another topic'] },
        correctAnswer: { answer: dto.topic },
        explanation: `This lesson focuses on ${dto.topic}`,
        points: 10,
        orderIndex: 0,
      },
    ];
  }
}
