import { ReactNode } from 'react';
import { Navigate } from 'react-router';
import { useAuthContext } from '../../contexts';
import { Loader } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode;
  requireAdmin?: boolean;
}

/**
 * Composant ProtectedRoute
 * Protège une route pour les utilisateurs authentifiés
 * 
 * @param children - Le contenu à afficher si l'utilisateur est authentifié
 * @param requireAdmin - Si true, nécessite le rôle admin (default: false)
 */
export default function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
  const { isAuthenticated, isAdmin, loading } = useAuthContext();

  // Afficher un loader pendant la vérification de l'authentification
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-8 h-8 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-gray-400">Vérification de l'authentification...</p>
        </div>
      </div>
    );
  }

  // Rediriger vers login si pas authentifié
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Rediriger vers dashboard si admin requis mais pas admin
  if (requireAdmin && !isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  // Afficher le contenu si authentifié
  return <>{children}</>;
}
