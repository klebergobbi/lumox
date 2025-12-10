import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEnum, IsOptional, IsArray, IsInt, IsObject } from 'class-validator';

export class CreateLessonDto {
  @ApiProperty({ example: 'English Greetings' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Learn basic greetings in English', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: { sections: [] } })
  @IsObject()
  @IsNotEmpty()
  content: any;

  @ApiProperty({ example: 'en' })
  @IsString()
  @IsNotEmpty()
  language: string;

  @ApiProperty({
    example: 'B1_INTERMEDIATE',
    enum: ['A1_BEGINNER', 'A2_ELEMENTARY', 'B1_INTERMEDIATE', 'B2_UPPER_INTERMEDIATE', 'C1_ADVANCED', 'C2_PROFICIENT']
  })
  @IsEnum(['A1_BEGINNER', 'A2_ELEMENTARY', 'B1_INTERMEDIATE', 'B2_UPPER_INTERMEDIATE', 'C1_ADVANCED', 'C2_PROFICIENT'])
  @IsNotEmpty()
  level: string;

  @ApiProperty({
    example: 'CONVERSATION',
    enum: ['VOCABULARY', 'GRAMMAR', 'CONVERSATION', 'READING', 'WRITING', 'LISTENING', 'MIXED']
  })
  @IsEnum(['VOCABULARY', 'GRAMMAR', 'CONVERSATION', 'READING', 'WRITING', 'LISTENING', 'MIXED'])
  @IsNotEmpty()
  type: string;

  @ApiProperty({ example: 15 })
  @IsInt()
  @IsOptional()
  estimatedDuration?: number;

  @ApiProperty({ example: ['greetings', 'basics'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  topics?: string[];

  @ApiProperty({ example: ['hello', 'hi', 'greetings'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  keywords?: string[];
}
