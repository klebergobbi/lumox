import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEnum, IsOptional, IsArray, IsInt, Min, Max } from 'class-validator';

export class GenerateLessonDto {
  @ApiProperty({ example: 'en', description: 'Target language code' })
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

  @ApiProperty({
    example: 'Business meetings and negotiations',
    description: 'Specific topic or theme for the lesson'
  })
  @IsString()
  @IsNotEmpty()
  topic: string;

  @ApiProperty({
    example: 15,
    description: 'Estimated duration in minutes',
    minimum: 5,
    maximum: 60
  })
  @IsInt()
  @Min(5)
  @Max(60)
  @IsOptional()
  duration?: number;

  @ApiProperty({
    example: ['formal language', 'professional vocabulary'],
    description: 'Additional keywords or focus areas',
    required: false
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  keywords?: string[];
}
