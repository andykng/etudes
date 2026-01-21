import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';

export const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="flex space-x-1">
              <div className="w-2 h-8 bg-congo-green"></div>
              <div className="w-2 h-8 bg-congo-yellow"></div>
              <div className="w-2 h-8 bg-congo-red"></div>
            </div>
            <span className="text-2xl font-bold text-primary-500">ParcoursCongo</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/formations" className="text-gray-700 hover:text-primary-500 font-medium">
              Formations BTS
            </Link>
            <Link to="/calendrier" className="text-gray-700 hover:text-primary-500 font-medium">
              Calendrier
            </Link>
            <Link to="/budget" className="text-gray-700 hover:text-primary-500 font-medium">
              Budget
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-primary-500 font-medium">
              Contact
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link
                  to={user?.is_admin ? '/admin' : '/tableau-de-bord'}
                  className="flex items-center space-x-2 text-primary-500 hover:text-primary-600"
                >
                  <LayoutDashboard size={20} />
                  <span className="font-medium">
                    {user?.is_admin ? 'Admin' : 'Tableau de bord'}
                  </span>
                </Link>
                <div className="flex items-center space-x-2 px-3 py-2 bg-gray-100 rounded-full">
                  <User size={18} className="text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">
                    {user?.prenom} {user?.nom}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-red-600 hover:text-red-700"
                >
                  <LogOut size={18} />
                  <span className="text-sm">Déconnexion</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-primary-500 hover:text-primary-600 font-medium"
                >
                  Connexion
                </Link>
                <Link to="/inscription" className="btn-primary">
                  Inscription
                </Link>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-3">
              <Link
                to="/formations"
                className="text-gray-700 hover:text-primary-500 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Formations BTS
              </Link>
              <Link
                to="/calendrier"
                className="text-gray-700 hover:text-primary-500 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Calendrier
              </Link>
              <Link
                to="/budget"
                className="text-gray-700 hover:text-primary-500 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Budget
              </Link>
              <Link
                to="/contact"
                className="text-gray-700 hover:text-primary-500 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>

              {isAuthenticated ? (
                <>
                  <Link
                    to={user?.is_admin ? '/admin' : '/tableau-de-bord'}
                    className="text-primary-500 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {user?.is_admin ? 'Admin' : 'Tableau de bord'}
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="text-left text-red-600 font-medium"
                  >
                    Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-primary-500 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Connexion
                  </Link>
                  <Link
                    to="/inscription"
                    className="btn-primary inline-block text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Inscription
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
