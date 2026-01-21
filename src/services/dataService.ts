import api from './api';
import type { FormationBTS, SuiviUtilisateur, CalendrierEvenement, BudgetResponse, UpcomingNotification } from '../types';

export const dataService = {
  async getFormations(bac?: string): Promise<FormationBTS[]> {
    const response = await api.get<FormationBTS[]>('/formations', {
      params: bac ? { bac } : {},
    });
    return response.data;
  },

  async getFormation(id: string): Promise<FormationBTS> {
    const response = await api.get<FormationBTS>(`/formations/${id}`);
    return response.data;
  },

  async getSuivi(): Promise<SuiviUtilisateur> {
    const response = await api.get<SuiviUtilisateur>('/suivi');
    return response.data;
  },

  async updateChecklist(item_id: string, completed: boolean) {
    const response = await api.put('/suivi/checklist', { item_id, completed });
    return response.data;
  },

  async getCalendrier(): Promise<CalendrierEvenement[]> {
    const response = await api.get<CalendrierEvenement[]>('/calendrier');
    return response.data;
  },

  async getBudget(): Promise<BudgetResponse> {
    const response = await api.get<BudgetResponse>('/budget');
    return response.data;
  },

  async sendContact(data: {
    nom: string;
    email: string;
    sujet: string;
    message: string;
  }) {
    const response = await api.post('/contact', data);
    return response.data;
  },

  async submitDossier(data: { message?: string; documents_joints?: string[] }) {
    const response = await api.post('/dossier/submit', data);
    return response.data;
  },

  async getUpcomingNotifications(): Promise<UpcomingNotification[]> {
    const response = await api.get<UpcomingNotification[]>('/notifications/upcoming');
    return response.data;
  },

  async updateNotificationPreferences(enabled: boolean) {
    const response = await api.put('/notifications/preferences', null, {
      params: { enabled },
    });
    return response.data;
  },
};
