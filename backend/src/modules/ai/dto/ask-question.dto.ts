import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class AskQuestionDto {
  @ApiProperty({ example: 'What is the difference between "affect" and "effect"?' })
  @IsString()
  @IsNotEmpty()
  question: string;

  @ApiProperty({ example: 'en', required: false })
  @IsString()
  @IsOptional()
  language?: string;

  @ApiProperty({ example: 'lessonId123', required: false, description: 'Context lesson ID' })
  @IsString()
  @IsOptional()
  lessonId?: string;
}
