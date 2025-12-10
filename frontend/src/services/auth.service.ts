import api from '../lib/axios';

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  email: string;
  password: string;
  name: string;
  nativeLanguage?: string;
  targetLanguage?: string;
  currentLevel?: string;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
    avatar?: string;
    nativeLanguage?: string;
    targetLanguage?: string;
    currentLevel?: string;
  };
  accessToken: string;
  refreshToken: string;
}

class AuthService {
  async login(data: LoginDto): Promise<AuthResponse> {
    const response = await api.post('/auth/login', data);
    return response.data;
  }

  async register(data: RegisterDto): Promise<AuthResponse> {
    const response = await api.post('/auth/register', data);
    return response.data;
  }

  async logout(): Promise<void> {
    await api.post('/auth/logout');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  async getProfile() {
    const response = await api.get('/users/profile');
    return response.data;
  }

  async updateProfile(data: Partial<RegisterDto>) {
    const response = await api.patch('/users/profile', data);
    return response.data;
  }

  async getStats() {
    const response = await api.get('/users/stats');
    return response.data;
  }
}

export default new AuthService();
