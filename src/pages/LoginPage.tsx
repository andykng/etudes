import { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, Shield } from 'lucide-react';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, verifyOTP } = useAuth();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [requiresOTP, setRequiresOTP] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (requiresOTP) {
        await verifyOTP(email, password, otpCode);
        navigate('/admin');
      } else {
        const response = await login(email, password);
        if (response.requires_otp) {
          setRequiresOTP(true);
        } else {
          const redirect = searchParams.get('redirect') || '/tableau-de-bord';
          navigate(redirect);
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Connexion</h1>
          <p className="text-gray-600">Accédez à votre tableau de bord</p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {requiresOTP && (
            <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Shield size={20} />
                <span className="font-medium">Vérification à deux facteurs</span>
              </div>
              <p className="text-sm">
                Un code OTP a été envoyé à votre adresse email. Il expire dans 5 minutes.
              </p>
            </div>
          )}

          {!requiresOTP ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input
                    type="email"
                    required
                    className="input-field pl-10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mot de passe
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input
                    type="password"
                    required
                    className="input-field pl-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Code OTP (6 chiffres)
              </label>
              <div className="relative">
                <Shield className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input
                  type="text"
                  required
                  maxLength={6}
                  className="input-field pl-10 text-center text-2xl tracking-widest"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="000000"
                />
              </div>
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading
              ? 'Connexion...'
              : requiresOTP
              ? 'Vérifier le code'
              : 'Se connecter'}
          </button>

          {requiresOTP && (
            <button
              type="button"
              onClick={() => {
                setRequiresOTP(false);
                setOtpCode('');
                setError('');
              }}
              className="btn-secondary w-full"
            >
              Retour
            </button>
          )}

          <p className="text-center text-gray-600 text-sm">
            Pas encore de compte ?{' '}
            <Link to="/inscription" className="text-primary-500 font-medium hover:underline">
              Créer un compte
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};
