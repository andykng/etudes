import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { dataService } from '../services/dataService';
import { SuiviUtilisateur, UpcomingNotification } from '../types';
import { CheckCircle, Circle, AlertCircle, Bell, Calendar, TrendingUp, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Link } from 'react-router-dom';

export const DashboardPage = () => {
  const { user } = useAuth();
  const [suivi, setSuivi] = useState<SuiviUtilisateur | null>(null);
  const [notifications, setNotifications] = useState<UpcomingNotification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [suiviData, notifData] = await Promise.all([
        dataService.getSuivi(),
        dataService.getUpcomingNotifications(),
      ]);
      setSuivi(suiviData);
      setNotifications(notifData.slice(0, 3));
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleItem = async (itemId: string, currentStatus: boolean) => {
    try {
      await dataService.updateChecklist(itemId, !currentStatus);
      await loadData();
    } catch (error) {
      console.error('Error updating checklist:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Dossier validé':
        return 'text-green-600 bg-green-100';
      case 'Dossier en cours d\'examen':
        return 'text-yellow-600 bg-yellow-100';
      case 'Dossier refusé':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getUrgencyStyle = (urgency: string) => {
    switch (urgency) {
      case 'critical':
        return 'border-l-4 border-red-500 bg-red-50';
      case 'warning':
        return 'border-l-4 border-yellow-500 bg-yellow-50';
      default:
        return 'border-l-4 border-blue-500 bg-blue-50';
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
          <h1 className="text-3xl font-bold text-gray-900">
            Bonjour, {user?.prenom} {user?.nom} 👋
          </h1>
          <p className="text-gray-600 mt-2">
            Bienvenue sur votre tableau de bord ParcoursCongo
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Progression</p>
                <p className="text-3xl font-bold text-primary-500">
                  {suivi?.progression.toFixed(0)}%
                </p>
              </div>
              <TrendingUp className="text-primary-500" size={40} />
            </div>
            <div className="mt-4 bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-500 h-2 rounded-full transition-all"
                style={{ width: `${suivi?.progression || 0}%` }}
              ></div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Statut du dossier</p>
                <p className={`text-sm font-bold px-3 py-1 rounded-full inline-block mt-2 ${getStatusColor(user?.statut_dossier || '')}`}>
                  {user?.statut_dossier}
                </p>
              </div>
              <CheckCircle className="text-green-500" size={40} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Type de Bac</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {user?.type_bac ? `Bac ${user.type_bac}` : 'Non renseigné'}
                </p>
              </div>
              <Calendar className="text-blue-500" size={40} />
            </div>
          </div>
        </div>

        {notifications.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 flex items-center">
              <Bell className="mr-2 text-primary-500" size={24} />
              Dates importantes à venir
            </h2>
            <div className="space-y-3">
              {notifications.map((notif) => (
                <div key={notif.id} className={`p-4 rounded-lg ${getUrgencyStyle(notif.urgency)}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">{notif.titre}</h3>
                      <p className="text-sm text-gray-700 mt-1">{notif.description}</p>
                      <p className="text-sm font-medium text-gray-900 mt-2">
                        📅 {format(new Date(notif.date), 'dd MMMM yyyy', { locale: fr })} •{' '}
                        {notif.days_until === 0
                          ? "Aujourd'hui"
                          : notif.days_until === 1
                          ? 'Demain'
                          : `Dans ${notif.days_until} jours`}
                      </p>
                    </div>
                    {notif.urgency === 'critical' && (
                      <AlertCircle className="text-red-500 flex-shrink-0" size={24} />
                    )}
                  </div>
                </div>
              ))}
            </div>
            <Link
              to="/calendrier"
              className="mt-4 inline-flex items-center text-primary-500 font-medium hover:underline"
            >
              Voir tout le calendrier <ExternalLink size={16} className="ml-1" />
            </Link>
          </div>
        )}

        <div>
          <h2 className="text-xl font-bold mb-4">Ma checklist de préparation</h2>
          <div className="card">
            <div className="space-y-3">
              {suivi?.checklist
                .sort((a, b) => a.ordre - b.ordre)
                .map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-start space-x-3 p-4 rounded-lg transition-all ${
                      item.completed || item.dispensee
                        ? 'bg-green-50 border border-green-200'
                        : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <button
                      onClick={() => !item.dispensee && handleToggleItem(item.id, item.completed)}
                      disabled={item.dispensee}
                      className="mt-1 flex-shrink-0"
                    >
                      {item.completed || item.dispensee ? (
                        <CheckCircle className="text-green-600" size={24} />
                      ) : (
                        <Circle className="text-gray-400 hover:text-primary-500" size={24} />
                      )}
                    </button>
                    <div className="flex-1">
                      <h3
                        className={`font-medium ${
                          item.completed || item.dispensee
                            ? 'text-green-700 line-through'
                            : 'text-gray-900'
                        }`}
                      >
                        {item.titre}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                      {item.dispensee && (
                        <span className="inline-block mt-2 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                          Dispensé
                        </span>
                      )}
                      {item.completed && item.date_completion && (
                        <p className="text-xs text-green-600 mt-2">
                          Complété le{' '}
                          {format(new Date(item.date_completion), 'dd MMMM yyyy', {
                            locale: fr,
                          })}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
            </div>

            {suivi && suivi.progression < 100 && (
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-700">
                  💡 <strong>Conseil :</strong> Complétez chaque étape dans l'ordre pour
                  maximiser vos chances de réussite. N'hésitez pas à{' '}
                  <Link to="/contact" className="underline font-medium">
                    nous contacter
                  </Link>{' '}
                  si vous avez besoin d'aide.
                </p>
              </div>
            )}

            {suivi && suivi.progression === 100 && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-700">
                  🎉 <strong>Félicitations !</strong> Vous avez complété toutes les étapes.
                  Votre dossier est prêt à être soumis !
                </p>
                <Link
                  to="/soumettre-dossier"
                  className="mt-3 btn-primary inline-block"
                >
                  Soumettre mon dossier
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
