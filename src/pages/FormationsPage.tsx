import { useEffect, useState } from 'react';
import { dataService } from '../services/dataService';
import { FormationBTS } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { GraduationCap, MapPin, TrendingUp, BookOpen, Briefcase, Search } from 'lucide-react';

export const FormationsPage = () => {
  const { user } = useAuth();
  const [formations, setFormations] = useState<FormationBTS[]>([]);
  const [filteredFormations, setFilteredFormations] = useState<FormationBTS[]>([]);
  const [selectedBac, setSelectedBac] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFormations();
  }, []);

  useEffect(() => {
    filterFormations();
  }, [selectedBac, searchTerm, formations]);

  const loadFormations = async () => {
    try {
      const data = await dataService.getFormations();
      setFormations(data);
      setFilteredFormations(data);
    } catch (error) {
      console.error('Error loading formations:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterFormations = () => {
    let filtered = formations;

    if (selectedBac) {
      filtered = filtered.filter((f) => f.bac_recommande.includes(selectedBac));
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (f) =>
          f.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
          f.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredFormations(filtered);
  };

  const getDifficultyLabel = (difficulte: number) => {
    const labels = ['Très facile', 'Facile', 'Moyen', 'Difficile', 'Très difficile'];
    return labels[difficulte - 1] || 'Moyen';
  };

  const getDifficultyColor = (difficulte: number) => {
    if (difficulte <= 2) return 'text-green-600 bg-green-100';
    if (difficulte === 3) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Formations BTS</h1>
          <p className="text-gray-600">
            Découvrez les BTS accessibles depuis le Congo-Brazzaville
          </p>
        </div>

        <div className="card mb-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rechercher une formation
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Ex: Commerce, Informatique..."
                  className="input-field pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filtrer par type de Bac
              </label>
              <select
                className="input-field"
                value={selectedBac}
                onChange={(e) => setSelectedBac(e.target.value)}
              >
                <option value="">Tous les Bacs</option>
                <option value="A">Bac A (Littéraire)</option>
                <option value="C">Bac C (Mathématiques)</option>
                <option value="D">Bac D (Sciences)</option>
                <option value="G">Bac G (Gestion)</option>
                <option value="F">Bac F (Technique)</option>
              </select>
            </div>
          </div>
          {user?.type_bac && (
            <button
              onClick={() => setSelectedBac(user.type_bac!)}
              className="mt-4 text-sm text-primary-500 font-medium hover:underline"
            >
              Voir les formations pour mon Bac ({user.type_bac})
            </button>
          )}
        </div>

        <div className="mb-4">
          <p className="text-gray-600">
            <strong>{filteredFormations.length}</strong> formation(s) trouvée(s)
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredFormations.map((formation) => (
            <div key={formation.id} className="card hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">{formation.nom}</h2>
                  <div className="flex flex-wrap gap-2">
                    {formation.bac_recommande.map((bac) => (
                      <span
                        key={bac}
                        className="badge bg-primary-100 text-primary-700"
                      >
                        Bac {bac}
                      </span>
                    ))}
                  </div>
                </div>
                <GraduationCap className="text-primary-500 flex-shrink-0" size={32} />
              </div>

              <p className="text-gray-700 mb-4">{formation.description}</p>

              <div className="space-y-3 mb-4">
                <div className="flex items-start space-x-2">
                  <TrendingUp className="text-gray-400 flex-shrink-0 mt-1" size={18} />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Niveau de difficulté</p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(
                        formation.difficulte
                      )}`}
                    >
                      {getDifficultyLabel(formation.difficulte)}
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <MapPin className="text-gray-400 flex-shrink-0 mt-1" size={18} />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Villes conseillées</p>
                    <p className="text-sm text-gray-600">
                      {formation.villes_conseillees.slice(0, 3).join(', ')}
                      {formation.villes_conseillees.length > 3 && '...'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <BookOpen className="text-gray-400 flex-shrink-0 mt-1" size={18} />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Matières principales</p>
                    <p className="text-sm text-gray-600">
                      {formation.matieres_principales.slice(0, 2).join(', ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <Briefcase className="text-gray-400 flex-shrink-0 mt-1" size={18} />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Débouchés</p>
                    <p className="text-sm text-gray-600">
                      {formation.debouches.slice(0, 2).join(', ')}
                      {formation.debouches.length > 2 && '...'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <a
                  href={`https://www.parcoursup.gouv.fr/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-500 font-medium hover:underline text-sm"
                >
                  Voir sur Parcoursup →
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredFormations.length === 0 && (
          <div className="card text-center py-12">
            <GraduationCap className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Aucune formation trouvée
            </h3>
            <p className="text-gray-600">
              Essayez de modifier vos critères de recherche
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
