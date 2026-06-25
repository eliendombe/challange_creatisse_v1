import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { Link2, Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuthContext } from '../../contexts';
import { isAdminHostname } from '../../lib/adminMode';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [autoLoginStarted, setAutoLoginStarted] = useState(false);
  const navigate = useNavigate();
  const { login, loading, error, isAuthenticated } = useAuthContext();

  useEffect(() => {
    if (isAuthenticated) {
      navigate(isAdminHostname() ? '/admin' : '/dashboard');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (!isAdminHostname() || autoLoginStarted || isAuthenticated || loading) {
      return;
    }

    setEmail('admin@example.com');
    setPassword('admin123');
    setAutoLoginStarted(true);

    const signInAdmin = async () => {
      const result = await login('admin@example.com', 'admin123');
      if (result.success) {
        navigate('/admin');
      } else {
        setFormError(result.error || 'Erreur lors de la connexion admin');
      }
    };

    void signInAdmin();
  }, [autoLoginStarted, isAuthenticated, loading, login, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!email || !password) {
      setFormError('Email et mot de passe sont requis');
      return;
    }

    const result = await login(email, password);
    if (result.success) {
      navigate(result.user?.role === 'admin' || isAdminHostname() ? '/admin' : '/dashboard');
    } else {
      setFormError(result.error || 'Erreur lors de la connexion');
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <Link2 className="w-8 h-8 text-blue-500" />
            <span className="text-2xl font-bold">href</span>
          </Link>
          <h1 className="text-3xl font-bold mb-2">Connexion</h1>
          <p className="text-gray-400">
            {isAdminHostname() ? "Accedez a l'espace admin" : 'Accedez a votre tableau de bord'}
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
          {(error || formError) && (
            <div className="mb-6 p-4 bg-red-900/20 border border-red-800 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="text-red-400 text-sm">{error || formError}</div>
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  disabled={loading}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-11 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  disabled={loading}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-11 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Connexion en cours...' : 'Se connecter'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-400">
              Pas encore de compte ?{' '}
              <Link to="/signup" className="text-blue-500 hover:text-blue-400">
                Inscrivez-vous
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
