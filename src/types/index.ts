export interface User {
  id: string;
  email: string;
  nom: string;
  prenom: string;
  ville: string;
  type_bac?: string;
  francais_langue_maternelle: boolean;
  email_verified: boolean;
  is_admin: boolean;
  statut_dossier: string;
  notifications_enabled: boolean;
  created_at: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  user: User;
  requires_otp: boolean;
}

export interface FormationBTS {
  id: string;
  nom: string;
  bac_recommande: string[];
  difficulte: number;
  villes_conseillees: string[];
  description: string;
  debouches: string[];
  matieres_principales: string[];
}

export interface ChecklistItem {
  id: string;
  titre: string;
  description: string;
  categorie: string;
  ordre: number;
  completed: boolean;
  date_completion?: string;
  dispensee: boolean;
}

export interface SuiviUtilisateur {
  id: string;
  user_id: string;
  checklist: ChecklistItem[];
  progression: number;
  updated_at: string;
}

export interface CalendrierEvenement {
  id: string;
  titre: string;
  description: string;
  date_debut: string;
  date_fin?: string;
  categorie: string;
  important: boolean;
}

export interface BudgetItem {
  nom: string;
  montant_fcfa: number;
  montant_euro: number;
  obligatoire: boolean;
}

export interface BudgetResponse {
  frais_fixes: BudgetItem[];
  total_fcfa: number;
  total_euro: number;
}

export interface AdminUserView {
  id: string;
  email: string;
  nom: string;
  prenom: string;
  ville: string;
  type_bac?: string;
  francais_langue_maternelle: boolean;
  email_verified: boolean;
  statut_dossier: string;
  progression: number;
  created_at: string;
}

export interface AdminStats {
  total_users: number;
  verified_users: number;
  unverified_users: number;
  by_bac: Record<string, number>;
  by_status: Record<string, number>;
}

export interface UpcomingNotification {
  id: string;
  titre: string;
  description: string;
  date: string;
  days_until: number;
  urgency: 'critical' | 'warning' | 'normal';
}
