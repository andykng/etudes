import { useEffect, useState } from 'react';
import { adminService } from '../services/adminService';
import { AdminUserView, AdminStats } from '../types';
import { Users, UserCheck, UserX, TrendingUp, Bell, Mail, Send } from 'lucide-react';

export const AdminPage = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<AdminUserView[]>([]);
  const [loading, setLoading] = useState(true);
  const [sendingReminders, setSendingReminders] = useState(false);
  const [reminderMessage, setReminderMessage] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [statsData, usersData] = await Promise.all([
        adminService.getStats(),
        adminService.getUsers(),
      ]);
      setStats(statsData);
      setUsers(usersData);
    } catch (error) {
      console.error('Error loading admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendReminders = async () => {
    setSendingReminders(true);
    setReminderMessage('');
    try {
      const result = await adminService.sendReminders();
      setReminderMessage(result.message);
    } catch (error) {
      setReminderMessage('Erreur lors de l\'envoi des rappels');
    } finally {
      setSendingReminders(false);
    }
  };

  const handleUpdateStatus = async (userId: string, newStatus: string) => {
    try {
      await adminService.updateUserStatus(userId, newStatus);
      await loadData();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Dossier validé':
        return 'badge-success';
      case 'Dossier en cours d\'examen':
        return 'badge-warning';
      case 'Dossier refusé':
        return 'badge-danger';
      default:
        return 'badge-info';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Administration ParcoursCongo
          </h1>
          <p className="text-gray-600">Gérez les utilisateurs et les notifications</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Utilisateurs totaux</p>
                <p className="text-3xl font-bold text-primary-500">
                  {stats?.total_users}
                </p>
              </div>
              <Users className="text-primary-500" size={40} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Comptes vérifiés</p>
                <p className="text-3xl font-bold text-green-600">
                  {stats?.verified_users}
                </p>
              </div>
              <UserCheck className="text-green-600" size={40} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Non vérifiés</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {stats?.unverified_users}
                </p>
              </div>
              <UserX className="text-yellow-600" size={40} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Taux validation</p>
                <p className="text-3xl font-bold text-blue-600">
                  {stats?.total_users
                    ? ((stats.verified_users / stats.total_users) * 100).toFixed(0)
                    : 0}
                  %
                </p>
              </div>
              <TrendingUp className="text-blue-600" size={40} />
            </div>
          </div>
        </div>

        <div className="card mb-8">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <Bell className="mr-2 text-primary-500" size={24} />
            Gestion des notifications
          </h2>
          <p className="text-gray-600 mb-4">
            Envoyez manuellement les rappels J-7 et J-1 pour toutes les dates importantes du calendrier.
          </p>
          <button
            onClick={handleSendReminders}
            disabled={sendingReminders}
            className="btn-primary flex items-center space-x-2"
          >
            <Send size={20} />
            <span>
              {sendingReminders ? 'Envoi en cours...' : 'Envoyer les rappels maintenant'}
            </span>
          </button>
          {reminderMessage && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg text-blue-700">
              {reminderMessage}
            </div>
          )}
        </div>

        {stats && (
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4">Répartition par Bac</h3>
              <div className="space-y-2">
                {Object.entries(stats.by_bac).map(([bac, count]) => (
                  <div key={bac} className="flex items-center justify-between">
                    <span className="text-gray-700">Bac {bac}</span>
                    <span className="font-bold text-primary-600">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4">Répartition par statut</h3>
              <div className="space-y-2">
                {Object.entries(stats.by_status).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between">
                    <span className="text-gray-700 text-sm">{status}</span>
                    <span className="font-bold text-primary-600">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="card">
          <h2 className="text-xl font-bold mb-6">Liste des utilisateurs</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Utilisateur
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Email
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Ville
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Bac
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Progression
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Statut
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900">
                          {user.prenom} {user.nom}
                        </p>
                        {!user.email_verified && (
                          <span className="text-xs text-red-600">Non vérifié</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <a
                        href={`mailto:${user.email}`}
                        className="text-sm text-blue-600 hover:underline flex items-center space-x-1"
                      >
                        <Mail size={14} />
                        <span>{user.email}</span>
                      </a>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-700">{user.ville}</td>
                    <td className="py-3 px-4 text-sm text-gray-700">
                      {user.type_bac || '-'}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[80px]">
                          <div
                            className="bg-primary-500 h-2 rounded-full"
                            style={{ width: `${user.progression}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-700">
                          {user.progression.toFixed(0)}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`${getStatusColor(user.statut_dossier)} text-xs`}>
                        {user.statut_dossier}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        className="text-sm border border-gray-300 rounded px-2 py-1"
                        value={user.statut_dossier}
                        onChange={(e) => handleUpdateStatus(user.id, e.target.value)}
                      >
                        <option value="En attente">En attente</option>
                        <option value="Dossier en cours d'examen">
                          En cours d'examen
                        </option>
                        <option value="Dossier validé">Validé</option>
                        <option value="Dossier refusé">Refusé</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
