import api from './api';
import type { TokenResponse, User } from '../types';

export const authService = {
  async register(data: {
    email: string;
    password: string;
    nom: string;
    prenom: string;
    ville: string;
    type_bac?: string;
  }) {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  async login(email: string, password: string): Promise<TokenResponse> {
    const response = await api.post<TokenResponse>('/auth/login', { email, password });
    if (response.data.access_token && !response.data.requires_otp) {
      localStorage.setItem('token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  async verifyOTP(email: string, password: string, otp_code: string): Promise<TokenResponse> {
    const response = await api.post<TokenResponse>('/auth/verify-otp', {
      email,
      password,
      otp_code,
    });
    if (response.data.access_token) {
      localStorage.setItem('token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  async verifyEmail(token: string) {
    const response = await api.post('/auth/verify-email', { token });
    return response.data;
  },

  async resendVerification(email: string) {
    const response = await api.post('/auth/resend-verification', null, {
      params: { email },
    });
    return response.data;
  },

  async getMe(): Promise<User> {
    const response = await api.get<User>('/auth/me');
    localStorage.setItem('user', JSON.stringify(response.data));
    return response.data;
  },

  async updateProfile(data: {
    type_bac?: string;
    francais_langue_maternelle?: boolean;
    notifications_enabled?: boolean;
  }) {
    const response = await api.put('/auth/profile', data);
    return response.data;
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  },
};
