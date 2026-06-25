import { useState } from 'react';
import { Link2, Zap, BarChart3, Lock, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router';
import { generateShortCode, getTitleFromUrl } from '../../utils/linkUtils';
import { saveTemporaryLink } from '../../services/temporaryLinkService';

export default function Landing() {
  const [url, setUrl] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [shortCode, setShortCode] = useState('');
  const navigate = useNavigate();

  const handleShorten = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    // Générer un code court
    const code = generateShortCode();
    setShortCode(code);
    
    // Stocker le lien temporaire
    saveTemporaryLink({
      longUrl: url,
      shortCode: code,
      title: getTitleFromUrl(url),
      createdAt: new Date().toISOString(),
    });
    
    setShowPreview(true);
  };

  const handleContinue = () => {
    navigate('/signup', { state: { fromLanding: true } });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-20">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">
              Raccourcissez vos liens.
              <br />
              <span className="text-blue-500">Suivez vos performances.</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              href est un gestionnaire de liens intelligent qui transforme vos URLs longues en liens courts,
              tout en collectant des données analytiques précieuses.
            </p>
          </div>

          <div className="max-w-3xl mx-auto mb-20">
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
              <form onSubmit={handleShorten}>
                <div className="flex gap-4">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://votre-url-longue.com/article/exemple"
                    className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                    required
                  />
                  <button
                    type="submit"
                    className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    Raccourcir
                  </button>
                </div>
              </form>

              {showPreview && (
                <div className="mt-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-gray-400 text-sm mb-1">Votre lien court sera :</p>
                      <p className="text-blue-500 font-mono text-lg">https://href.com/{shortCode}</p>
                    </div>
                  </div>
                  <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 mb-4">
                    <p className="text-yellow-500 text-sm">
                      Pour copier et gérer ce lien, vous devez créer un compte gratuit.
                    </p>
                  </div>
                  <button
                    onClick={handleContinue}
                    className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    Créer un compte pour continuer
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">Rapide et Simple</h3>
              <p className="text-gray-400">
                Créez des liens courts en quelques secondes avec notre interface intuitive.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">Analytics Détaillés</h3>
              <p className="text-gray-400">
                Suivez les clics, les sources de trafic, les plateformes et estimez vos revenus.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">Personnalisation</h3>
              <p className="text-gray-400">
                Personnalisez vos slugs, metadata et suivez vos performances en temps réel.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
