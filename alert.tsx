import { Copy, Edit, Trash2, ExternalLink, MousePointerClick, DollarSign } from 'lucide-react';
import { useState } from 'react';

interface LinkCardProps {
  id: string;
  shortUrl: string;
  originalUrl: string;
  clicks: number;
  revenue: number;
  createdAt: string;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onViewStats?: (id: string) => void;
}

export default function LinkCard({
  id,
  shortUrl,
  originalUrl,
  clicks,
  revenue,
  createdAt,
  onEdit,
  onDelete,
  onViewStats,
}: LinkCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-400 font-mono text-lg flex items-center gap-2"
            >
              {shortUrl}
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              onClick={handleCopy}
              className="text-gray-400 hover:text-white transition-colors"
              title="Copier"
            >
              <Copy className="w-4 h-4" />
            </button>
            {copied && <span className="text-green-500 text-sm">Copié!</span>}
          </div>
          <p className="text-gray-400 text-sm truncate">{originalUrl}</p>
          <p className="text-gray-500 text-xs mt-1">Créé le {new Date(createdAt).toLocaleDateString('fr-FR')}</p>
        </div>
      </div>

      <div className="flex items-center gap-6 mb-4">
        <div className="flex items-center gap-2">
          <MousePointerClick className="w-4 h-4 text-gray-400" />
          <span className="text-white font-semibold">{clicks}</span>
          <span className="text-gray-400 text-sm">clics</span>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-green-500" />
          <span className="text-white font-semibold">${revenue.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onViewStats && onViewStats(id)}
          className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm"
        >
          Voir les stats
        </button>
        <button
          onClick={() => onEdit && onEdit(id)}
          className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
          title="Modifier"
        >
          <Edit className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete && onDelete(id)}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          title="Supprimer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
