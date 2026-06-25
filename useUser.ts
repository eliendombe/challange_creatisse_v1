import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { Link2, Mail, Lock, User, AlertCircle, Loader } from 'lucide-react';
import { useAuthContext } from '../../contexts';
import { getTemporaryLinks, clearTemporaryLinks } from '../../services/temporaryLinkService';
import { apiClient } from '../../api/client';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { register, loading, error, isAuthenticated } = useAuthContext();

  // Rediriger si déjà connecté
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const validateForm = (email: string, username: string, password: string, confirmPassword: string) => {
    if (!email || !username || !password || !confirmPassword) {
      setFormError('Tous les champs sont requis');
      return false;
    }

    if (password.length < 8) {
      setFormError('Le mot de passe doit contenir au moins 8 caractères');
      return false;
    }

    if (password !== confirmPassword) {
      setFormError('Les mots de passe ne correspondent pas');
      return false;
    }

    if (username.length < 3) {
      setFormError('Le nom d\'utilisateur doit contenir au moins 3 caractères');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!validateForm(email, username, password, confirmPassword)) {
      return;
    }

    const result = await register(email, username, password, confirmPassword);
    if (result.success) {
      // Récupérer et créer les liens temporaires
      try {
        const temporaryLinks = getTemporaryLinks();
        
        if (temporaryLinks.length > 0) {
          console.log('📝 Creating temporary links after registration:', temporaryLinks.length);
          
          for (const tempLink of temporaryLinks) {
            try {
              await apiClient.createLink({
                shortCode: tempLink.shortCode,
                longUrl: tempLink.longUrl,
              });
              console.log('✅ Temporary link created:', tempLink.shortCode);
            } catch (err) {
              console.error('❌ Error creating temporary link:', err);
            }
          }
          
          // Nettoyer les liens temporaires
          clearTemporaryLinks();
        }
      } catch (err) {
        console.error('❌ Error processing temporary links:', err);
      }
      
      navigate('/dashboard');
    } else {
      setFormError(result.error || 'Erreur lors de l\'inscription');
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <Link2 className="w-8 h-8 text-blue-500" />
            <span className="text-2xl font-bold">href</span>
          </Link>
          <h1 className="text-3xl font-bold mb-2">Inscription</h1>
          <p className="text-gray-400">Créez votre compte gratuitement</p>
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
              <label className="block text-sm font-medium text-gray-400 mb-2">Nom d'utilisateur</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Mon nom d'utilisateur"
                  disabled={loading}
                  minLength={3}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-11 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  required
                />
              </div>
            </div>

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
                  placeholder="••••••••"
                  disabled={loading}
                  minLength={8}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-11 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  required
                />
              </div>
              <p className="text-xs text-gray-500">Minimum 8 caractères</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Confirmer le mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  disabled={loading}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-11 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  required
                />
              </div>
              {password && confirmPassword && password !== confirmPassword && (
                <p className="text-xs text-red-500">Les mots de passe ne correspondent pas</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Inscription en cours...' : 'Créer mon compte'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-400">
              Déjà un compte ?{' '}
              <Link to="/login" className="text-blue-500 hover:text-blue-400">
                Connectez-vous
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
