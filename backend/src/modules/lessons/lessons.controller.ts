import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { LessonsService } from './lessons.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('lessons')
@Controller('lessons')
export class LessonsController {
  constructor(private readonly lessonsService: LessonsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new lesson' })
  create(@CurrentUser() user: any, @Body() createLessonDto: CreateLessonDto) {
    return this.lessonsService.create(user.id, createLessonDto);
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all lessons' })
  @ApiQuery({ name: 'language', required: false })
  @ApiQuery({ name: 'level', required: false })
  @ApiQuery({ name: 'type', required: false })
  @ApiQuery({ name: 'search', required: false })
  findAll(
    @Query('language') language?: string,
    @Query('level') level?: string,
    @Query('type') type?: string,
    @Query('search') search?: string,
  ) {
    return this.lessonsService.findAll({ language, level, type, search });
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get lesson by ID' })
  findOne(@Param('id') id: string, @CurrentUser() user?: any) {
    return this.lessonsService.findOne(id, user?.id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a lesson' })
  update(
    @Param('id') id: string,
    @CurrentUser() user: any,
    @Body() updateLessonDto: Partial<CreateLessonDto>,
  ) {
    return this.lessonsService.update(id, user.id, updateLessonDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a lesson' })
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.lessonsService.delete(id, user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/publish')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Publish a lesson' })
  publish(@Param('id') id: string, @CurrentUser() user: any) {
    return this.lessonsService.publish(id, user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/start')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Start a lesson' })
  startLesson(@Param('id') id: string, @CurrentUser() user: any) {
    return this.lessonsService.startLesson(user.id, id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('exercises/:id/submit')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Submit an exercise answer' })
  submitExercise(
    @Param('id') exerciseId: string,
    @CurrentUser() user: any,
    @Body() answer: any,
  ) {
    return this.lessonsService.submitExercise(user.id, exerciseId, answer);
  }
}
