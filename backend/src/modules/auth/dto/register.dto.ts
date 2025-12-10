import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength, IsEnum, IsOptional } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'StrongPassword123!' })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  password: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'pt-BR', required: false })
  @IsString()
  @IsOptional()
  nativeLanguage?: string;

  @ApiProperty({ example: 'en', required: false })
  @IsString()
  @IsOptional()
  targetLanguage?: string;

  @ApiProperty({ example: 'B1_INTERMEDIATE', enum: ['A1_BEGINNER', 'A2_ELEMENTARY', 'B1_INTERMEDIATE', 'B2_UPPER_INTERMEDIATE', 'C1_ADVANCED', 'C2_PROFICIENT'], required: false })
  @IsString()
  @IsOptional()
  currentLevel?: string;
}
