export default function DashboardQuickActionsSection() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold mb-4">Actions rapides</h2>
            <div className="space-y-3">
                <button className="w-full text-left px-4 py-3 rounded-lg border hover:bg-blue-50 hover:text-blue-600 transition text-sm font-medium">
                    Modifier mon CV
                </button>
                <button className="w-full text-left px-4 py-3 rounded-lg border hover:bg-blue-50 hover:text-blue-600 transition text-sm font-medium">
                    Mettre à jour mes préférences
                </button>
                <button className="w-full text-left px-4 py-3 rounded-lg border hover:bg-blue-50 hover:text-blue-600 transition text-sm font-medium">
                    Parcourir les offres
                </button>
            </div>
    </section>
  );
}