import { useEffect, useState } from 'react';
import {
  AlertCircle,
  DollarSign,
  Link2,
  Loader,
  MousePointerClick,
  Settings,
  Users,
} from 'lucide-react';
import { Link } from 'react-router';
import Navbar from '../components/Navbar';
import StatsCard from '../components/StatsCard';
import { apiClient } from '../../api/client';

interface AdminActivity {
  type: 'user_registered' | 'link_created' | 'link_updated' | 'link_deleted';
  userId: number;
  username: string;
  email: string;
  timestamp: string;
  message: string;
  metadata?: {
    shortCode?: string;
    title?: string;
    longUrl?: string;
  };
}

interface TopUser {
  id: number;
  username: string;
  email: string;
  linksCount: number;
  totalClicks: number;
}

interface AdminStatsData {
  totalUsers: number;
  totalLinks: number;
  totalClicks: number;
  recentActivity: AdminActivity[];
  topUsers: TopUser[];
}

export default function AdminDashboard() {
  const [rpm, setRpm] = useState(0.5);
  const [isEditingRPM, setIsEditingRPM] = useState(false);
  const [tempRpm, setTempRpm] = useState(rpm.toString());
  const [stats, setStats] = useState<AdminStatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await apiClient.getStats();

        if (response.success && response.data) {
          setStats(response.data);
        } else {
          throw new Error(response.message || 'Failed to fetch stats');
        }
      } catch (err: any) {
        console.error('Error fetching stats:', err);
        setError(err.message || 'Error fetching statistics');
      } finally {
        setLoading(false);
      }
    };

    void fetchStats();
  }, []);

  const totalUsers = stats?.totalUsers || 0;
  const totalLinks = stats?.totalLinks || 0;
  const totalClicks = stats?.totalClicks || 0;
  const totalRevenue = (totalClicks / 1000) * rpm;
  const recentActivity = stats?.recentActivity || [];
  const topUsers = stats?.topUsers || [];

  const handleSaveRPM = () => {
    const newRpm = parseFloat(tempRpm);
    if (!isNaN(newRpm) && newRpm >= 0) {
      setRpm(newRpm);
      setIsEditingRPM(false);
    }
  };

  const formatRelativeTime = (value: string) => {
    const date = new Date(value);
    const seconds = Math.max(1, Math.floor((Date.now() - date.getTime()) / 1000));

    if (seconds < 60) {
      return 'Il y a quelques secondes';
    }

    if (seconds < 3600) {
      const minutes = Math.floor(seconds / 60);
      return `Il y a ${minutes} minute${minutes > 1 ? 's' : ''}`;
    }

    if (seconds < 86400) {
      const hours = Math.floor(seconds / 3600);
      return `Il y a ${hours} heure${hours > 1 ? 's' : ''}`;
    }

    const days = Math.floor(seconds / 86400);
    return `Il y a ${days} jour${days > 1 ? 's' : ''}`;
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar isAuthenticated={true} isAdmin={true} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader className="w-8 h-8 animate-spin text-blue-500 mr-3" />
            <p className="text-gray-400">Chargement des statistiques...</p>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-800 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div className="text-red-400 text-sm">{error}</div>
          </div>
        )}

        {!loading && (
          <>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
                <p className="text-gray-400">Vue d'ensemble de la plateforme</p>
              </div>
              <Link
                to="/admin/users"
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                <Users className="w-5 h-5" />
                Gerer les utilisateurs
              </Link>
            </div>

            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <StatsCard
                title="Total d'utilisateurs"
                value={totalUsers.toLocaleString()}
                icon={Users}
                iconColor="text-blue-500"
              />
              <StatsCard
                title="Liens generes"
                value={totalLinks.toLocaleString()}
                icon={Link2}
                iconColor="text-purple-500"
              />
              <StatsCard
                title="Total de clics"
                value={totalClicks.toLocaleString()}
                icon={MousePointerClick}
                iconColor="text-green-500"
              />
              <StatsCard
                title="Revenus estimes"
                value={`$${totalRevenue.toFixed(2)}`}
                icon={DollarSign}
                iconColor="text-yellow-500"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Settings className="w-5 h-5 text-blue-500" />
                  <h2 className="text-xl font-bold">Configuration RPM Google</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      RPM actuel (Revenue Per Mille)
                    </label>
                    {isEditingRPM ? (
                      <div className="flex gap-2">
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={tempRpm}
                          onChange={(e) => setTempRpm(e.target.value)}
                          className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                        />
                        <button
                          onClick={handleSaveRPM}
                          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Enregistrer
                        </button>
                        <button
                          onClick={() => {
                            setTempRpm(rpm.toString());
                            setIsEditingRPM(false);
                          }}
                          className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
                        >
                          Annuler
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between bg-gray-800 border border-gray-700 rounded-lg px-4 py-3">
                        <span className="text-2xl font-bold text-white">${rpm.toFixed(2)}</span>
                        <button
                          onClick={() => {
                            setTempRpm(rpm.toString());
                            setIsEditingRPM(true);
                          }}
                          className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm"
                        >
                          Modifier
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-2">Impact du RPM :</p>
                    <p className="text-white">
                      <span className="font-semibold">1 000 clics</span> = ${rpm.toFixed(2)}
                    </p>
                    <p className="text-white">
                      <span className="font-semibold">10 000 clics</span> = ${(rpm * 10).toFixed(2)}
                    </p>
                    <p className="text-white">
                      <span className="font-semibold">100 000 clics</span> = ${(rpm * 100).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
                <h2 className="text-xl font-bold mb-6">Activite recente</h2>
                <div className="space-y-4">
                  {recentActivity.length === 0 && (
                    <p className="text-gray-500 text-sm">Aucune activite recente disponible.</p>
                  )}
                  {recentActivity.map((activity, index) => (
                    <div
                      key={`${activity.type}-${activity.userId}-${activity.timestamp}-${index}`}
                      className="flex items-start gap-3 pb-4 border-b border-gray-800 last:border-0 last:pb-0"
                    >
                      <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                      <div className="flex-1">
                        <p className="text-white">
                          <span className="font-semibold">{activity.username}</span> {activity.message}
                        </p>
                        {activity.metadata?.shortCode && (
                          <p className="text-gray-400 text-sm mt-1">
                            Lien: /{activity.metadata.shortCode}
                          </p>
                        )}
                        {activity.type === 'link_updated' && activity.metadata?.newTitle && (
                          <p className="text-gray-500 text-sm mt-1">
                            Nouveau titre: {activity.metadata.newTitle}
                          </p>
                        )}
                        <p className="text-gray-500 text-sm">
                          {formatRelativeTime(activity.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-6">Top 10 utilisateurs par revenus</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-800">
                      <th className="text-left py-3 px-4 text-gray-400 font-medium">Utilisateur</th>
                      <th className="text-left py-3 px-4 text-gray-400 font-medium">Email</th>
                      <th className="text-right py-3 px-4 text-gray-400 font-medium">Liens</th>
                      <th className="text-right py-3 px-4 text-gray-400 font-medium">Clics</th>
                      <th className="text-right py-3 px-4 text-gray-400 font-medium">Revenus</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topUsers.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-6 px-4 text-center text-gray-500">
                          Aucune donnee utilisateur disponible.
                        </td>
                      </tr>
                    )}
                    {topUsers.map((user) => (
                      <tr key={user.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                        <td className="py-3 px-4 text-white font-medium">{user.username}</td>
                        <td className="py-3 px-4 text-gray-400">{user.email}</td>
                        <td className="py-3 px-4 text-right text-white">{user.linksCount}</td>
                        <td className="py-3 px-4 text-right text-white">
                          {user.totalClicks.toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-right text-green-500 font-semibold">
                          ${((user.totalClicks / 1000) * rpm).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
