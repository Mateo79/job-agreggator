export default function DashboardStatsSection() {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-10 h-10 bg-blue-500 rounded-lg mb-3 opacity-20"></div>
            <p className="text-2xl font-bold text-gray-900">12</p>
            <p className="text-sm text-gray-500">Candidatures</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-10 h-10 bg-purple-500 rounded-lg mb-3 opacity-20"></div>
            <p className="text-2xl font-bold text-gray-900">5</p>
            <p className="text-sm text-gray-500">Offres sauvegardées</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-10 h-10 bg-green-500 rounded-lg mb-3 opacity-20"></div>
            <p className="text-2xl font-bold text-gray-900">2</p>
            <p className="text-sm text-gray-500">Entretiens</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-10 h-10 bg-orange-500 rounded-lg mb-3 opacity-20"></div>
            <p className="text-2xl font-bold text-gray-900">78%</p>
            <p className="text-sm text-gray-500">Score profil</p>
        </div>
    </section>
  );
}