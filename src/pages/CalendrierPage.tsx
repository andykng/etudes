import { useEffect, useState } from 'react';
import { dataService } from '../services/dataService';
import { CalendrierEvenement } from '../types';
import { Calendar, Clock, AlertCircle, Filter } from 'lucide-react';
import { format, parseISO, differenceInDays } from 'date-fns';
import { fr } from 'date-fns/locale';

export const CalendrierPage = () => {
  const [evenements, setEvenements] = useState<CalendrierEvenement[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<CalendrierEvenement[]>([]);
  const [selectedCategorie, setSelectedCategorie] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvenements();
  }, []);

  useEffect(() => {
    filterEvents();
  }, [selectedCategorie, evenements]);

  const loadEvenements = async () => {
    try {
      const data = await dataService.getCalendrier();
      setEvenements(data);
      setFilteredEvents(data);
    } catch (error) {
      console.error('Error loading calendar:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterEvents = () => {
    if (!selectedCategorie) {
      setFilteredEvents(evenements);
    } else {
      setFilteredEvents(evenements.filter((e) => e.categorie === selectedCategorie));
    }
  };

  const getDaysUntil = (dateStr: string) => {
    const eventDate = parseISO(dateStr);
    const today = new Date();
    return differenceInDays(eventDate, today);
  };

  const getCategoryColor = (categorie: string) => {
    switch (categorie) {
      case 'parcoursup':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'campus_france':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'tcf':
        return 'bg-purple-100 text-purple-700 border-purple-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getCategoryLabel = (categorie: string) => {
    switch (categorie) {
      case 'parcoursup':
        return 'Parcoursup';
      case 'campus_france':
        return 'Campus France';
      case 'tcf':
        return 'TCF';
      default:
        return categorie;
    }
  };

  const getUrgencyStyle = (daysUntil: number) => {
    if (daysUntil < 0) return 'opacity-50';
    if (daysUntil <= 7) return 'border-l-4 border-red-500';
    if (daysUntil <= 30) return 'border-l-4 border-yellow-500';
    return 'border-l-4 border-blue-500';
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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Calendrier Parcoursup 2025
          </h1>
          <p className="text-gray-600">
            Toutes les dates importantes pour votre candidature en BTS
          </p>
        </div>

        <div className="card mb-6">
          <div className="flex items-center space-x-4">
            <Filter className="text-gray-400" size={20} />
            <select
              className="input-field flex-1"
              value={selectedCategorie}
              onChange={(e) => setSelectedCategorie(e.target.value)}
            >
              <option value="">Toutes les catégories</option>
              <option value="parcoursup">Parcoursup</option>
              <option value="campus_france">Campus France</option>
              <option value="tcf">TCF</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {filteredEvents.map((event) => {
            const daysUntil = getDaysUntil(event.date_debut);
            const isPast = daysUntil < 0;
            const isImportant = event.important;

            return (
              <div
                key={event.id}
                className={`card ${getUrgencyStyle(daysUntil)} ${
                  isPast ? 'opacity-50' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span
                        className={`text-xs px-2 py-1 rounded-full border ${getCategoryColor(
                          event.categorie
                        )}`}
                      >
                        {getCategoryLabel(event.categorie)}
                      </span>
                      {isImportant && (
                        <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700 border border-red-300 flex items-center space-x-1">
                          <AlertCircle size={12} />
                          <span>Important</span>
                        </span>
                      )}
                      {isPast && (
                        <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                          Passé
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {event.titre}
                    </h3>
                    <p className="text-gray-700 mb-3">{event.description}</p>

                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Calendar size={16} />
                        <span>
                          {format(parseISO(event.date_debut), 'dd MMMM yyyy', {
                            locale: fr,
                          })}
                          {event.date_fin &&
                            ` - ${format(parseISO(event.date_fin), 'dd MMMM yyyy', {
                              locale: fr,
                            })}`}
                        </span>
                      </div>

                      {!isPast && (
                        <div className="flex items-center space-x-2">
                          <Clock size={16} className={daysUntil <= 7 ? 'text-red-500' : 'text-blue-500'} />
                          <span
                            className={`font-medium ${
                              daysUntil <= 7 ? 'text-red-600' : 'text-blue-600'
                            }`}
                          >
                            {daysUntil === 0
                              ? "Aujourd'hui !"
                              : daysUntil === 1
                              ? 'Demain'
                              : `Dans ${daysUntil} jours`}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {!isPast && daysUntil <= 7 && (
                    <AlertCircle className="text-red-500 flex-shrink-0" size={24} />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredEvents.length === 0 && (
          <div className="card text-center py-12">
            <Calendar className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Aucun événement trouvé
            </h3>
            <p className="text-gray-600">
              Essayez de modifier vos filtres
            </p>
          </div>
        )}

        <div className="mt-8 card bg-blue-50 border-blue-200">
          <h3 className="font-bold text-blue-900 mb-2 flex items-center">
            <AlertCircle className="mr-2" size={20} />
            Rappels automatiques
          </h3>
          <p className="text-sm text-blue-700">
            Vous recevrez automatiquement des rappels par email 7 jours et 1 jour avant chaque date importante. Vous pouvez gérer vos préférences de notifications dans votre profil.
          </p>
        </div>
      </div>
    </div>
  );
};
