export default function DashboardRecentApplicationsSection() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-4">Candidatures récentes</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
        <thead className="text-sm text-gray-500 border-b">
            <tr>
                <th className="pb-2">Poste</th>
                <th className="pb-2">Entreprise</th>
                <th className="pb-2">Statut</th>
                <th className="pb-2">Date</th>
            </tr>
        </thead>
        <tbody className="divide-y">
            <tr className="text-sm">
                <td className="py-3 font-medium">Développeur Fullstack</td>
                <td className="py-3 text-gray-600">TechCorp</td>
                <td className="py-3">
                    <span className="px-2 py-1 rounded-full text-xs font-medium text-blue-600 bg-blue-50">
                    En cours
                    </span>
                </td>
            <td className="py-3 text-gray-500">12/05/2024</td>
            </tr>

            <tr className="text-sm">
                <td className="py-3 font-medium">Data Analyst</td>
                <td className="py-3 text-gray-600">DataFlow</td>
                <td className="py-3">
                    <span className="px-2 py-1 rounded-full text-xs font-medium text-green-600 bg-green-50">
                    Entretien
                    </span>
                </td>
            <td className="py-3 text-gray-500">10/05/2024</td>
            </tr>

            <tr className="text-sm">
                <td className="py-3 font-medium">UX Designer</td>
                <td className="py-3 text-gray-600">CreativeStudio</td>
                <td className="py-3">
                    <span className="px-2 py-1 rounded-full text-xs font-medium text-red-600 bg-red-50">
                    Refusé
                    </span>
                </td>
            <td className="py-3 text-gray-500">08/05/2024</td>
            </tr>
          </tbody>
        </table>
        </div>
    </section>
  );
}