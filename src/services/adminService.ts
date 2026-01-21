import api from './api';
import type { AdminUserView, AdminStats } from '../types';

export const adminService = {
  async getUsers(): Promise<AdminUserView[]> {
    const response = await api.get<AdminUserView[]>('/admin/users');
    return response.data;
  },

  async getUserDetails(userId: string) {
    const response = await api.get(`/admin/user/${userId}`);
    return response.data;
  },

  async updateUserStatus(userId: string, statut_dossier: string) {
    const response = await api.put('/admin/user/status', {
      user_id: userId,
      statut_dossier,
    });
    return response.data;
  },

  async getStats(): Promise<AdminStats> {
    const response = await api.get<AdminStats>('/admin/stats');
    return response.data;
  },

  async sendReminders() {
    const response = await api.post('/notifications/send-reminders');
    return response.data;
  },

  async getNotificationStats() {
    const response = await api.get('/admin/notifications/stats');
    return response.data;
  },

  async getContacts() {
    const response = await api.get('/admin/contacts');
    return response.data;
  },

  async getSubmissions() {
    const response = await api.get('/admin/submissions');
    return response.data;
  },
};
