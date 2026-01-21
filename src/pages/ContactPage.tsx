import { useState } from 'react';
import { dataService } from '../services/dataService';
import { Mail, User, MessageSquare, Send, CheckCircle } from 'lucide-react';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    sujet: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await dataService.sendContact(formData);
      setSuccess(true);
      setFormData({ nom: '', email: '', sujet: '', message: '' });
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Erreur lors de l\'envoi du message');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full card text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="text-green-600" size={32} />
          </div>
          <h2 className="text-2xl font-bold mb-4">Message envoyé !</h2>
          <p className="text-gray-600 mb-6">
            Merci pour votre message. Nous vous répondrons dans les plus brefs délais.
          </p>
          <button onClick={() => setSuccess(false)} className="btn-primary">
            Envoyer un autre message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Contactez-nous</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Une question sur votre dossier, Parcoursup ou Campus France ? Notre équipe est là
            pour vous aider.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="card text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Mail className="text-primary-500" size={24} />
            </div>
            <h3 className="font-bold text-gray-900 mb-1">Email</h3>
            <p className="text-sm text-gray-600">contact@webspros.com</p>
          </div>

          <div className="card text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <MessageSquare className="text-primary-500" size={24} />
            </div>
            <h3 className="font-bold text-gray-900 mb-1">Support</h3>
            <p className="text-sm text-gray-600">Réponse sous 24-48h</p>
          </div>

          <div className="card text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <User className="text-primary-500" size={24} />
            </div>
            <h3 className="font-bold text-gray-900 mb-1">Assistance</h3>
            <p className="text-sm text-gray-600">7j/7 via email</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Envoyez-nous un message</h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom complet *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input
                  type="text"
                  required
                  className="input-field pl-10"
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  placeholder="Jean Dupont"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input
                  type="email"
                  required
                  className="input-field pl-10"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sujet de votre message *
              </label>
              <select
                required
                className="input-field"
                value={formData.sujet}
                onChange={(e) => setFormData({ ...formData, sujet: e.target.value })}
              >
                <option value="">Sélectionnez un sujet</option>
                <option value="question">Question générale</option>
                <option value="parcoursup">Aide Parcoursup</option>
                <option value="campus-france">Aide Campus France</option>
                <option value="dossier">Mon dossier</option>
                <option value="technique">Problème technique</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Votre message *
              </label>
              <textarea
                required
                rows={6}
                className="input-field resize-none"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Décrivez votre question ou problème en détail..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center space-x-2"
            >
              <Send size={20} />
              <span>{loading ? 'Envoi en cours...' : 'Envoyer le message'}</span>
            </button>
          </div>
        </form>

        <div className="mt-12 card bg-blue-50 border-blue-200 max-w-2xl mx-auto">
          <h3 className="font-bold text-blue-900 mb-3">Questions fréquentes</h3>
          <div className="space-y-3 text-sm text-blue-800">
            <div>
              <p className="font-medium">Combien de temps pour recevoir une réponse ?</p>
              <p className="text-blue-700">
                Nous répondons généralement sous 24 à 48 heures ouvrées.
              </p>
            </div>
            <div>
              <p className="font-medium">
                Je n'ai pas reçu l'email de vérification, que faire ?
              </p>
              <p className="text-blue-700">
                Vérifiez vos spams et utilisez la fonction "Renvoyer l'email" sur la page de
                connexion.
              </p>
            </div>
            <div>
              <p className="font-medium">Comment suivre l'état de mon dossier ?</p>
              <p className="text-blue-700">
                Connectez-vous à votre tableau de bord pour voir le statut en temps réel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
