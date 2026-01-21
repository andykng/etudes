import { useEffect, useState } from 'react';
import { dataService } from '../services/dataService';
import { BudgetResponse } from '../types';
import { DollarSign, Check, AlertCircle } from 'lucide-react';

export const BudgetPage = () => {
  const [budget, setBudget] = useState<BudgetResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBudget();
  }, []);

  const loadBudget = async () => {
    try {
      const data = await dataService.getBudget();
      setBudget(data);
    } catch (error) {
      console.error('Error loading budget:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('fr-FR').format(num);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!budget) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Erreur de chargement</p>
      </div>
    );
  }

  const fraisObligatoires = budget.frais_fixes.filter((f) => f.obligatoire);
  const fraisOptionnels = budget.frais_fixes.filter((f) => !f.obligatoire);
  const totalComplet = budget.frais_fixes.reduce((sum, f) => sum + f.montant_fcfa, 0);
  const totalCompletEuro = budget.frais_fixes.reduce((sum, f) => sum + f.montant_euro, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Budget Prévisionnel</h1>
          <p className="text-gray-600">
            Estimation des frais pour votre projet d'études en France
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-primary-500 to-primary-700 text-white">
            <p className="text-sm opacity-90 mb-2">Total Obligatoire (FCFA)</p>
            <p className="text-4xl font-bold">{formatNumber(budget.total_fcfa)}</p>
            <p className="text-sm opacity-75 mt-2">≈ {formatNumber(budget.total_euro)}€</p>
          </div>

          <div className="card bg-gradient-to-br from-congo-green to-green-700 text-white">
            <p className="text-sm opacity-90 mb-2">Budget Complet (FCFA)</p>
            <p className="text-4xl font-bold">{formatNumber(totalComplet)}</p>
            <p className="text-sm opacity-75 mt-2">≈ {formatNumber(totalCompletEuro)}€</p>
          </div>
        </div>

        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Check className="mr-2 text-green-600" size={24} />
            Frais obligatoires
          </h2>
          <div className="space-y-3">
            {fraisObligatoires.map((frais, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{frais.nom}</h3>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">
                    {formatNumber(frais.montant_fcfa)} FCFA
                  </p>
                  <p className="text-sm text-gray-600">{formatNumber(frais.montant_euro)}€</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t flex items-center justify-between">
            <p className="font-bold text-lg">Sous-total obligatoire</p>
            <div className="text-right">
              <p className="font-bold text-xl text-primary-600">
                {formatNumber(budget.total_fcfa)} FCFA
              </p>
              <p className="text-gray-600">{formatNumber(budget.total_euro)}€</p>
            </div>
          </div>
        </div>

        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <DollarSign className="mr-2 text-blue-600" size={24} />
            Frais additionnels recommandés
          </h2>
          <div className="space-y-3">
            {fraisOptionnels.map((frais, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{frais.nom}</h3>
                  <p className="text-sm text-gray-600 mt-1">Estimation variable</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">
                    {formatNumber(frais.montant_fcfa)} FCFA
                  </p>
                  <p className="text-sm text-gray-600">{formatNumber(frais.montant_euro)}€</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card bg-blue-50 border-blue-200">
          <h3 className="font-bold text-blue-900 mb-3 flex items-center">
            <AlertCircle className="mr-2" size={20} />
            Informations importantes
          </h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                <strong>Caution bancaire :</strong> La caution de 7 380€ (4 840 000 FCFA) est
                obligatoire pour l'obtention du visa étudiant. Elle sert de garantie de
                ressources financières.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                <strong>TCF :</strong> Le Test de Connaissance du Français peut être passé à
                l'IFC de Brazzaville ou Pointe-Noire. Dispensé si le français est votre langue
                maternelle.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                <strong>Taux de change :</strong> Les montants en euros sont indicatifs
                (1€ ≈ 656 FCFA). Consultez le taux actuel avant vos démarches.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                <strong>Budget mensuel en France :</strong> Prévoyez environ 600-800€/mois pour
                le logement, la nourriture et les transports (variable selon la ville).
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-6 card bg-green-50 border-green-200">
          <h3 className="font-bold text-green-900 mb-2">💡 Conseil</h3>
          <p className="text-sm text-green-800">
            Commencez à constituer votre budget le plus tôt possible. Certaines banques
            congolaises proposent des prêts étudiants pour financer vos études en France.
            Renseignez-vous auprès de votre conseiller bancaire.
          </p>
        </div>
      </div>
    </div>
  );
};
