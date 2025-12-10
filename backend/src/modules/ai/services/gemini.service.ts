import { Injectable, Logger, InternalServerErrorException, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';

@Injectable()
export class GeminiService {
  private readonly logger = new Logger(GeminiService.name);
  private genAI: GoogleGenerativeAI;
  private model: GenerativeModel;

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');

    if (!apiKey) {
      this.logger.warn('GEMINI_API_KEY not configured. AI features will be limited.');
      return;
    }

    this.genAI = new GoogleGenerativeAI(apiKey);

    const modelName = this.configService.get<string>('GEMINI_MODEL', 'gemini-1.5-flash');

    this.model = this.genAI.getGenerativeModel({
      model: modelName,
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 8192,
      },
    });

    this.logger.log('Gemini AI initialized with model: ' + modelName);
  }

  async generateText(prompt: string): Promise<string> {
    if (!this.model) {
      throw new InternalServerErrorException('Gemini AI not configured. Please set GEMINI_API_KEY in .env');
    }

    try {
      this.logger.debug('Generating text...');

      const result = await this.model.generateContent(prompt);
      const response = result.response;
      const text = response.text();

      this.logger.debug('Generated ' + text.length + ' characters');

      return text;
    } catch (error) {
      this.handleGeminiError(error);
    }
  }

  async generateStructuredContent(prompt: string): Promise<any> {
    const text = await this.generateText(prompt);

    try {
      let cleanedText = text.trim();

      // Remove markdown code blocks
      if (cleanedText.startsWith('```json')) {
        cleanedText = cleanedText.slice(7);
      } else if (cleanedText.startsWith('```')) {
        cleanedText = cleanedText.slice(3);
      }

      if (cleanedText.endsWith('```')) {
        cleanedText = cleanedText.slice(0, -3);
      }

      cleanedText = cleanedText.trim();

      const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        this.logger.debug('Successfully parsed JSON response');
        return parsed;
      }

      this.logger.warn('No JSON object found in response, returning raw text');
      return { content: text };
    } catch (error) {
      this.logger.warn('Failed to parse as JSON: ' + error.message);
      return { content: text, parseError: true };
    }
  }

  async chat(messages: Array<{ role: string; content: string }>): Promise<string> {
    if (!this.model) {
      throw new InternalServerErrorException('Gemini AI not configured');
    }

    try {
      const history = messages.slice(0, -1).map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      }));

      const chat = this.model.startChat({ history });
      const lastMessage = messages[messages.length - 1];

      const result = await chat.sendMessage(lastMessage.content);
      const response = result.response;

      return response.text();
    } catch (error) {
      this.handleGeminiError(error);
    }
  }

  isConfigured(): boolean {
    return !!this.model;
  }

  private handleGeminiError(error: any): never {
    const errorMessage = error.message || 'Unknown error';

    this.logger.error('Gemini API error: ' + errorMessage, error.stack);

    if (errorMessage.includes('429') || errorMessage.includes('quota') || errorMessage.includes('RATE_LIMIT')) {
      throw new HttpException(
        'Rate limit exceeded. Please try again in a few minutes.',
        HttpStatus.TOO_MANY_REQUESTS
      );
    }

    if (errorMessage.includes('API_KEY') || errorMessage.includes('401') || errorMessage.includes('authentication')) {
      throw new HttpException(
        'AI service configuration error. Please contact support.',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }

    if (errorMessage.includes('SAFETY') || errorMessage.includes('blocked')) {
      throw new HttpException(
        'Content was blocked by safety filters. Please try a different topic.',
        HttpStatus.BAD_REQUEST
      );
    }

    throw new InternalServerErrorException('Failed to generate AI content: ' + errorMessage);
  }
}
