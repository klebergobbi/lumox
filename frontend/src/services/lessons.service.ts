import api from '../lib/axios';

export interface Lesson {
  id: string;
  title: string;
  description?: string;
  content: any;
  language: string;
  level: string;
  type: string;
  status: string;
  estimatedDuration: number;
  topics: string[];
  keywords: string[];
  isAiGenerated: boolean;
  createdAt: string;
  _count?: {
    exercises: number;
  };
  userProgress?: {
    status: string;
    progress: number;
    score?: number;
  };
}

export interface GenerateLessonDto {
  language: string;
  level: string;
  type: string;
  topic: string;
  duration?: number;
  keywords?: string[];
}

class LessonsService {
  async getAll(filters?: {
    language?: string;
    level?: string;
    type?: string;
    search?: string;
  }): Promise<Lesson[]> {
    const params = new URLSearchParams();
    if (filters?.language) params.append('language', filters.language);
    if (filters?.level) params.append('level', filters.level);
    if (filters?.type) params.append('type', filters.type);
    if (filters?.search) params.append('search', filters.search);

    const response = await api.get(`/lessons?${params.toString()}`);
    return response.data;
  }

  async getById(id: string): Promise<Lesson> {
    const response = await api.get(`/lessons/${id}`);
    return response.data;
  }

  async startLesson(id: string) {
    const response = await api.post(`/lessons/${id}/start`);
    return response.data;
  }

  async submitExercise(exerciseId: string, answer: any) {
    const response = await api.post(`/lessons/exercises/${exerciseId}/submit`, answer);
    return response.data;
  }

  async generateLesson(data: GenerateLessonDto) {
    const response = await api.post('/ai/generate-lesson', data);
    return response.data;
  }

  async askQuestion(question: string, lessonId?: string) {
    const response = await api.post('/ai/ask', {
      question,
      lessonId,
    });
    return response.data;
  }
}

export default new LessonsService();
