import { useState } from 'react';

export default function AdminOverviewSection() {
    const [isSyncing, setIsSyncing] = useState(false);
    const [syncMessage, setSyncMessage] = useState('');

    const handleSyncData = () => {
        setIsSyncing(true);
        setSyncMessage('');
        
        setTimeout(() => {
        setIsSyncing(false);
        setSyncMessage('Script Python lancé avec succès. Vérifie les logs serveur.');
        }, 2000);
    };

return (
    <section className="space-y-6">
      {/* Cartes statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <p className="text-gray-400 text-sm">Utilisateurs</p>
                <p className="text-3xl font-bold mt-1">1,240</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <p className="text-gray-400 text-sm">Offres actives</p>
                <p className="text-3xl font-bold mt-1">892</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <p className="text-gray-400 text-sm">Candidatures</p>
                <p className="text-3xl font-bold mt-1">3,410</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <p className="text-gray-400 text-sm">Taux conversion</p>
                <p className="text-3xl font-bold mt-1">12.4%</p>
            </div>
        </div>

      {/* Synchronisation Python */}
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                <h3 className="text-lg font-semibold text-white">Synchronisation des offres</h3>
                    <p className="text-sm text-gray-400 mt-1">
                        Relancer le script Python pour télécharger et mettre à jour la base de données.
                    </p>
                </div>
            <button
            onClick={handleSyncData}
            disabled={isSyncing}
            className={`px-6 py-3 rounded-lg font-medium transition whitespace-nowrap ${
                isSyncing
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700 active:scale-95'
            }`}
            >
            {isSyncing ? 'Lancement en cours...' : 'Relancer le script Python'}
            </button>
        </div>

        {syncMessage && (
        <div className="text-green-400 text-sm font-medium bg-green-900/30 px-4 py-2 rounded-lg border border-green-700/50">
            {syncMessage}
        </div>
        )}
    </section>
);
}