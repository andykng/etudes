import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex space-x-1">
                <div className="w-2 h-8 bg-congo-green"></div>
                <div className="w-2 h-8 bg-congo-yellow"></div>
                <div className="w-2 h-8 bg-congo-red"></div>
              </div>
              <span className="text-xl font-bold">ParcoursCongo</span>
            </div>
            <p className="text-gray-400 text-sm">
              Votre passerelle vers un BTS en France depuis le Congo-Brazzaville.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/formations" className="text-gray-400 hover:text-white">
                  Formations BTS
                </Link>
              </li>
              <li>
                <Link to="/calendrier" className="text-gray-400 hover:text-white">
                  Calendrier
                </Link>
              </li>
              <li>
                <Link to="/budget" className="text-gray-400 hover:text-white">
                  Budget
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Ressources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://www.parcoursup.gouv.fr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white"
                >
                  Parcoursup
                </a>
              </li>
              <li>
                <a
                  href="https://www.congobrazzaville.campusfrance.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white"
                >
                  Campus France Congo
                </a>
              </li>
              <li>
                <a
                  href="https://www.if-congo.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white"
                >
                  IFC Brazzaville
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center space-x-2">
                <Mail size={16} />
                <span>contact@webspros.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>Brazzaville, Congo</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} />
                <span>+242 XX XXX XXXX</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 ParcoursCongo - Conçu par WebSpros pour les étudiants du Congo-Brazzaville</p>
        </div>
      </div>
    </footer>
  );
};
