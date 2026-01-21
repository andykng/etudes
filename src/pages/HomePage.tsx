import { Link } from 'react-router-dom';
import { GraduationCap, Calendar, DollarSign, CheckCircle, ArrowRight, MapPin, Users } from 'lucide-react';

export const HomePage = () => {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary-500 to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Réalisez vos études en France
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                ParcoursCongo vous accompagne dans toutes les étapes pour intégrer un BTS en France depuis le Congo-Brazzaville.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/inscription" className="bg-white text-primary-500 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors inline-flex items-center space-x-2">
                  <span>Commencer maintenant</span>
                  <ArrowRight size={20} />
                </Link>
                <Link to="/formations" className="bg-primary-600 text-white px-8 py-4 rounded-full font-bold hover:bg-primary-800 transition-colors border-2 border-white">
                  Découvrir les BTS
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-congo-green rounded-full p-2">
                      <CheckCircle className="text-white" size={24} />
                    </div>
                    <span className="text-lg">Plus de 50 formations BTS</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-congo-yellow rounded-full p-2">
                      <CheckCircle className="text-white" size={24} />
                    </div>
                    <span className="text-lg">Suivi personnalisé</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-congo-red rounded-full p-2">
                      <CheckCircle className="text-white" size={24} />
                    </div>
                    <span className="text-lg">Accompagnement complet</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Comment ça marche ?</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-primary-500" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">1. Inscription</h3>
              <p className="text-gray-600">Créez votre compte gratuitement</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="text-primary-500" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">2. Choisir sa formation</h3>
              <p className="text-gray-600">Explorez les BTS adaptés à votre bac</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-primary-500" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">3. Suivre les étapes</h3>
              <p className="text-gray-600">Checklist complète Parcoursup & Campus France</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-primary-500" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">4. Partir en France</h3>
              <p className="text-gray-600">Réalisez votre rêve d'études</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Nos outils</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Link to="/formations" className="card hover:shadow-xl transition-shadow">
              <GraduationCap className="text-primary-500 mb-4" size={48} />
              <h3 className="text-xl font-bold mb-2">Catalogue BTS</h3>
              <p className="text-gray-600 mb-4">
                Découvrez toutes les formations BTS accessibles selon votre type de bac.
              </p>
              <span className="text-primary-500 font-medium inline-flex items-center">
                Explorer <ArrowRight size={16} className="ml-1" />
              </span>
            </Link>

            <Link to="/calendrier" className="card hover:shadow-xl transition-shadow">
              <Calendar className="text-primary-500 mb-4" size={48} />
              <h3 className="text-xl font-bold mb-2">Calendrier Parcoursup</h3>
              <p className="text-gray-600 mb-4">
                Ne manquez aucune date importante avec nos rappels automatiques.
              </p>
              <span className="text-primary-500 font-medium inline-flex items-center">
                Voir le calendrier <ArrowRight size={16} className="ml-1" />
              </span>
            </Link>

            <Link to="/budget" className="card hover:shadow-xl transition-shadow">
              <DollarSign className="text-primary-500 mb-4" size={48} />
              <h3 className="text-xl font-bold mb-2">Calculateur de budget</h3>
              <p className="text-gray-600 mb-4">
                Estimez tous les frais nécessaires pour votre projet d'études.
              </p>
              <span className="text-primary-500 font-medium inline-flex items-center">
                Calculer <ArrowRight size={16} className="ml-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Prêt à commencer votre aventure ?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Rejoignez des centaines d'étudiants congolais qui réalisent leur rêve d'études en France.
          </p>
          <Link
            to="/inscription"
            className="bg-white text-primary-500 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors inline-block"
          >
            Créer mon compte gratuitement
          </Link>
        </div>
      </section>
    </div>
  );
};
