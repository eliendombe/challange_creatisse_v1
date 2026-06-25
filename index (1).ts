import { useMemo, useState } from 'react';
import { Plus, MousePointerClick, DollarSign, Link2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import StatsCard from '../components/StatsCard';
import LinkCard from '../components/LinkCard';
import CreateLinkModal, { LinkFormData } from '../components/CreateLinkModal';
import LinkStatsModal from '../components/LinkStatsModal';
import { useAuthContext } from '../../contexts';
import { useLinks, useUser } from '../../hooks';

interface LinkItem {
  id: string;
  shortCode: string;
  longUrl: string;
  title?: string;
  clicks: number;
  createdAt: string;
  shortUrl?: string;
  revenue?: number;
}

export default function Dashboard() {
  const { logout } = useAuthContext();
  const { user, loading: userLoading, error: userError } = useUser();
  const {
    links,
    loading: linksLoading,
    error: linksError,
    fetchLinks,
    createLink,
    updateLink,
    deleteLink,
  } = useLinks();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isStatsModalOpen, setIsStatsModalOpen] = useState(false);
  const [selectedLink, setSelectedLink] = useState<LinkItem | null>(null);
  const [editingLink, setEditingLink] = useState<LinkItem | null>(null);

  const RPM = 0.5;

  const totalClicks = useMemo(
    () => links.reduce((sum, link) => sum + link.clicks, 0),
    [links]
  );

  const totalRevenue = useMemo(
    () => links.reduce((sum, link) => sum + link.clicks * RPM / 1000, 0),
    [links]
  );

  const handleCreateLink = async (data: LinkFormData) => {
    const result = await createLink({
      originalUrl: data.originalUrl,
      title: data.customTitle || data.originalUrl,
      slug: data.slug,
    });

    if (!result.success) {
      console.error('Erreur création lien', result.error);
    }
  };

  const handleEditLink = async (data: LinkFormData) => {
    if (!editingLink) return;

    const result = await updateLink(editingLink.id, {
      title: data.customTitle || editingLink.title,
    });

    if (!result.success) {
      console.error('Erreur mise à jour lien', result.error);
    }

    setEditingLink(null);
  };

  const handleDeleteLink = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce lien ?')) {
      return;
    }

    const result = await deleteLink(id);
    if (!result.success) {
      console.error('Erreur suppression lien', result.error);
    }
  };

  const handleViewStats = (id: string) => {
    const link = links.find((l) => l.id === id);
    if (link) {
      const linkWithStats = {
        ...link,
        shortUrl: `https://href.com/${link.shortCode}`,
        revenue: (link.clicks * RPM) / 1000,
      };
      setSelectedLink(linkWithStats);
      setIsStatsModalOpen(true);
    }
  };

  const handleEditClick = (id: string) => {
    const link = links.find((l) => l.id === id);
    if (link) {
      setEditingLink(link);
      setIsCreateModalOpen(true);
    }
  };

  const loading = userLoading || linksLoading;
  const error = userError || linksError;

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar isAuthenticated={true} onLogout={logout} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-gray-400">Gérez vos liens et suivez vos statistiques</p>
            {user?.username && (
              <p className="text-gray-500 text-sm">Connecté en tant que {user.username}</p>
            )}
          </div>
          <button
            onClick={() => {
              setEditingLink(null);
              setIsCreateModalOpen(true);
            }}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            <Plus className="w-5 h-5" />
            Nouveau lien
          </button>
        </div>

        {loading && (
          <div className="mb-8 p-6 bg-gray-900 border border-gray-800 rounded-lg text-center text-gray-400">
            Chargement des données...
          </div>
        )}

        {error && (
          <div className="mb-8 p-6 bg-red-900/20 border border-red-800 rounded-lg text-red-300">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Total de clics"
            value={totalClicks.toLocaleString()}
            icon={MousePointerClick}
            iconColor="text-blue-500"
          />
          <StatsCard
            title="Revenus estimés"
            value={`$${totalRevenue.toFixed(2)}`}
            icon={DollarSign}
            iconColor="text-green-500"
          />
          <StatsCard
            title="Liens créés"
            value={links.length}
            icon={Link2}
            iconColor="text-purple-500"
          />
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold mb-4">Vos liens</h2>
        </div>

        {links.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-12 text-center">
            <Link2 className="w-16 h-16 text-gray-700 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">
              Aucun lien créé
            </h3>
            <p className="text-gray-500 mb-6">
              Commencez par créer votre premier lien court
            </p>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              <Plus className="w-5 h-5" />
              Créer mon premier lien
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {links.map((link) => (
              <LinkCard
                key={link.id}
                id={link.id}
                shortUrl={`https://href.com/${link.shortCode}`}
                originalUrl={link.longUrl}
                clicks={link.clicks}
                revenue={(link.clicks * RPM) / 1000}
                createdAt={link.createdAt}
                onEdit={handleEditClick}
                onDelete={handleDeleteLink}
                onViewStats={handleViewStats}
              />
            ))}
          </div>
        )}
      </main>

      <CreateLinkModal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false);
          setEditingLink(null);
        }}
        onSubmit={editingLink ? handleEditLink : handleCreateLink}
        initialData={
          editingLink
            ? {
                originalUrl: editingLink.longUrl,
                slug: editingLink.shortCode,
                customTitle: editingLink.title || '',
              }
            : undefined
        }
        mode={editingLink ? 'edit' : 'create'}
      />

      {selectedLink && (
        <LinkStatsModal
          isOpen={isStatsModalOpen}
          onClose={() => setIsStatsModalOpen(false)}
          link={selectedLink}
        />
      )}
    </div>
  );
}
