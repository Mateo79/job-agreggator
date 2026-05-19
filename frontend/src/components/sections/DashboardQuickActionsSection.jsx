export default function DashboardQuickActionsSection() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold mb-4">Actions rapides</h2>
            <div className="flex flex-col space-y-3">
                <a href="/settings">
                    <button className="w-full text-left px-4 py-3 rounded-lg border hover:bg-blue-50 hover:text-blue-600 transition text-sm font-medium">
                        Modifier mon CV
                    </button>
                </a>
                <a href="/settings">
                    <button className="w-full text-left px-4 py-3 rounded-lg border hover:bg-blue-50 hover:text-blue-600 transition text-sm font-medium">
                        Mettre à jour mes préférences
                    </button>
                </a>
                <a href="/offres">
                    <button className="w-full text-left px-4 py-3 rounded-lg border hover:bg-blue-50 hover:text-blue-600 transition text-sm font-medium">
                        Parcourir les offres
                    </button>
                </a>
            </div>
    </section>
  );
}