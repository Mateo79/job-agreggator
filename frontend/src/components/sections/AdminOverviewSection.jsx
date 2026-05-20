import { useState, useEffect } from 'react';

export default function AdminOverviewSection() {
    const [isSyncing, setIsSyncing] = useState(false);
    const [syncMessage, setSyncMessage] = useState('');
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem("token");

                const res = await fetch("http://localhost:3000/admin/stats", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = await res.json();
                setStats(data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchStats();
    }, []);

    const handleSyncData = async () => {
        setIsSyncing(true);
        setSyncMessage('');
        const token = localStorage.getItem("token");

        const ticketRes = await fetch("http://localhost:3000/admin/stream-ticket", {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` }
        });

        const { ticket } = await ticketRes.json();

        const source = new EventSource(
            `http://localhost:3000/admin/run-data-script/stream?ticket=${ticket}`
        );

        source.onmessage = (e) => {
            const data = JSON.parse(e.data);
            if (data.log) setSyncMessage(prev => prev + "\n" + data.log);
            if (data.error) setSyncMessage(prev => prev + "\n" + data.error);

            if (data.done) {
                setIsSyncing(false);
                source.close();
            }
        };

        source.onerror = () => {
            setSyncMessage(prev => prev + "\nConnexion perdue");
            setIsSyncing(false);
            source.close();
        };
    };

return (
    <section className="space-y-6">
      {/* Cartes statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <p className="text-gray-400 text-sm">Utilisateurs</p>
                <p>{stats ? stats.total_users : '...'}</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <p className="text-gray-400 text-sm">Offres actives</p>
                <p>{stats ? stats.total_offres : '...'}</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <p className="text-gray-400 text-sm">Candidatures</p>
                <p>{stats ? stats.total_applications : '...'}</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <p className="text-gray-400 text-sm">Taux conversion</p>
                <p>{stats ? stats.conversion_rate + '%' : '...'}</p>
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
            <pre className="text-green-400 text-sm bg-green-900/30 px-4 py-2 rounded-lg border border-green-700/50 whitespace-pre-wrap">
                {syncMessage}
            </pre>
        )}
    </section>
);
}