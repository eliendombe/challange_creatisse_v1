import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  Loader,
  Search,
  Shield,
  ShieldOff,
  Trash2,
} from 'lucide-react';
import { Link } from 'react-router';
import Navbar from '../components/Navbar';
import { useAdmin } from '../../hooks/useAdmin';

interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  linksCount: number;
  totalClicks: number;
  revenue: number;
  joinedAt: string;
}

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const rpm = 0.5;
  const { users, loading, error, pagination, getAllUsers, updateUser, deleteUser } = useAdmin();

  useEffect(() => {
    void getAllUsers();
  }, []);

  const mappedUsers = useMemo<User[]>(
    () =>
      users.map((user) => ({
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role === 'admin' ? 'admin' : 'user',
        linksCount: Number(user.linksCount || 0),
        totalClicks: Number(user.totalClicks || 0),
        revenue: (Number(user.totalClicks || 0) / 1000) * rpm,
        joinedAt: user.createdAt,
      })),
    [users]
  );

  const filteredUsers = mappedUsers.filter(
    (user) =>
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggleRole = async (user: User) => {
    const nextRole = user.role === 'admin' ? 'user' : 'admin';
    const result = await updateUser(user.id, {
      email: user.email,
      username: user.username,
      role: nextRole,
    });

    if (result.success) {
      setSelectedUser((current) =>
        current?.id === user.id ? { ...current, role: nextRole } : current
      );
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm("Etes-vous sur de vouloir supprimer cet utilisateur ?")) {
      return;
    }

    const result = await deleteUser(userId);
    if (result.success) {
      setSelectedUser((current) => (current?.id === userId ? null : current));
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar isAuthenticated={true} isAdmin={true} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link
            to="/admin"
            className="p-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold mb-2">Gestion des utilisateurs</h1>
            <p className="text-gray-400">
              {pagination.total} utilisateur{pagination.total > 1 ? 's' : ''} au total
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-800 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div className="text-red-400 text-sm">{error}</div>
          </div>
        )}

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher par nom ou email..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-11 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-12 text-gray-400">
              <Loader className="w-6 h-6 animate-spin text-blue-500 mr-3" />
              Chargement des utilisateurs...
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800">
                  <tr>
                    <th className="text-left py-4 px-6 text-gray-400 font-medium">Utilisateur</th>
                    <th className="text-right py-4 px-6 text-gray-400 font-medium">Liens</th>
                    <th className="text-right py-4 px-6 text-gray-400 font-medium">Clics</th>
                    <th className="text-right py-4 px-6 text-gray-400 font-medium">Revenus</th>
                    <th className="text-center py-4 px-6 text-gray-400 font-medium">Role</th>
                    <th className="text-center py-4 px-6 text-gray-400 font-medium">Inscription</th>
                    <th className="text-center py-4 px-6 text-gray-400 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                      <td className="py-4 px-6">
                        <div>
                          <p className="text-white font-medium">{user.username}</p>
                          <p className="text-gray-400 text-sm">{user.email}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right text-white">{user.linksCount}</td>
                      <td className="py-4 px-6 text-right text-white">
                        {user.totalClicks.toLocaleString()}
                      </td>
                      <td className="py-4 px-6 text-right text-green-500 font-semibold">
                        ${user.revenue.toFixed(2)}
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            user.role === 'admin'
                              ? 'bg-blue-500/10 text-blue-400'
                              : 'bg-gray-500/10 text-gray-300'
                          }`}
                        >
                          {user.role === 'admin' ? 'Admin' : 'Utilisateur'}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center text-gray-400">
                        {new Date(user.joinedAt).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setSelectedUser(user)}
                            className="p-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
                            title="Voir les details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => void handleToggleRole(user)}
                            className={`p-2 rounded-lg transition-colors ${
                              user.role === 'admin'
                                ? 'bg-yellow-600 text-white hover:bg-yellow-700'
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                            }`}
                            title={user.role === 'admin' ? 'Retirer admin' : 'Promouvoir admin'}
                          >
                            {user.role === 'admin' ? (
                              <ShieldOff className="w-4 h-4" />
                            ) : (
                              <Shield className="w-4 h-4" />
                            )}
                          </button>
                          <button
                            onClick={() => void handleDeleteUser(user.id)}
                            className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {!loading && filteredUsers.length === 0 && (
          <div className="text-center py-12 text-gray-400">Aucun utilisateur trouve</div>
        )}
      </main>

      {selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gray-900 border-b border-gray-800 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">Details de l'utilisateur</h2>
              <button
                onClick={() => setSelectedUser(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                x
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Nom</p>
                  <p className="text-white text-lg font-semibold">{selectedUser.username}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Email</p>
                  <p className="text-white text-lg font-semibold">{selectedUser.email}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Role</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                      selectedUser.role === 'admin'
                        ? 'bg-blue-500/10 text-blue-400'
                        : 'bg-gray-500/10 text-gray-300'
                    }`}
                  >
                    {selectedUser.role === 'admin' ? 'Admin' : 'Utilisateur'}
                  </span>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Date d'inscription</p>
                  <p className="text-white text-lg font-semibold">
                    {new Date(selectedUser.joinedAt).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Liens crees</p>
                  <p className="text-2xl font-bold text-white">{selectedUser.linksCount}</p>
                </div>
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Total de clics</p>
                  <p className="text-2xl font-bold text-white">
                    {selectedUser.totalClicks.toLocaleString()}
                  </p>
                </div>
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Revenus estimes</p>
                  <p className="text-2xl font-bold text-green-500">
                    ${selectedUser.revenue.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => void handleToggleRole(selectedUser)}
                  className={`flex-1 px-6 py-3 rounded-lg transition-colors font-semibold ${
                    selectedUser.role === 'admin'
                      ? 'bg-yellow-600 text-white hover:bg-yellow-700'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {selectedUser.role === 'admin'
                    ? 'Retirer les droits admin'
                    : 'Promouvoir administrateur'}
                </button>
                <button
                  onClick={() => void handleDeleteUser(selectedUser.id)}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
                >
                  Supprimer cet utilisateur
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
