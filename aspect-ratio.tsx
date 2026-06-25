import { X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface LinkStatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  link: {
    id?: string;
    shortCode?: string;
    shortUrl?: string;
    longUrl?: string;
    originalUrl?: string;
    clicks: number;
    revenue?: number;
    title?: string;
    createdAt?: string;
  };
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export default function LinkStatsModal({ isOpen, onClose, link }: LinkStatsModalProps) {
  if (!isOpen) return null;

  const osPlatforms = [
    { name: 'Android', clicks: 145 },
    { name: 'iOS', clicks: 98 },
    { name: 'Windows', clicks: 67 },
    { name: 'macOS', clicks: 43 },
    { name: 'Linux', clicks: 12 },
  ];

  const referrers = [
    { name: 'Facebook', clicks: 180 },
    { name: 'Twitter', clicks: 95 },
    { name: 'Instagram', clicks: 67 },
    { name: 'Direct', clicks: 43 },
    { name: 'Other', clicks: 80 },
  ];

  const clicksByPeriod = [
    { period: 'Lun', clicks: 45 },
    { period: 'Mar', clicks: 52 },
    { period: 'Mer', clicks: 38 },
    { period: 'Jeu', clicks: 67 },
    { period: 'Ven', clicks: 89 },
    { period: 'Sam', clicks: 73 },
    { period: 'Dim', clicks: 61 },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gray-900 border-b border-gray-800 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Statistiques du lien</h2>
            <p className="text-blue-500 font-mono">{link.shortUrl || link.shortCode || 'N/A'}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <p className="text-gray-400 text-sm mb-2">Total de clics</p>
              <p className="text-3xl font-bold text-white">{link.clicks}</p>
            </div>
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <p className="text-gray-400 text-sm mb-2">Revenus estimés</p>
              <p className="text-3xl font-bold text-green-500">${(link.revenue || 0).toFixed(2)}</p>
            </div>
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <p className="text-gray-400 text-sm mb-2">Taux de clics unique</p>
              <p className="text-3xl font-bold text-white">100%</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Clics par jour (7 derniers jours)</h3>
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={clicksByPeriod}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="period" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="clicks" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Clics par plateforme</h3>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={osPlatforms}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="clicks"
                    >
                      {osPlatforms.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-4">
                  {osPlatforms.map((platform, index) => (
                    <div key={platform.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="text-gray-400">{platform.name}</span>
                      </div>
                      <span className="text-white font-semibold">{platform.clicks}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Clics par source</h3>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={referrers}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="clicks"
                    >
                      {referrers.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-4">
                  {referrers.map((referrer, index) => (
                    <div key={referrer.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="text-gray-400">{referrer.name}</span>
                      </div>
                      <span className="text-white font-semibold">{referrer.clicks}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
