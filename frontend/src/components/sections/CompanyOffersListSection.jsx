export default function CompanyOffersListSection() {
	return (
		<section className="bg-white p-6 rounded-xl border border-gray-200">
			<h2 className="text-lg font-bold mb-4">Mes offres publiées</h2>
			<div className="overflow-x-auto">
				<table className="w-full text-left border-collapse">
					<thead className="border-b border-gray-200 text-sm text-gray-500">
						<tr>
							<th className="pb-3">Titre</th>
							<th className="pb-3">Statut</th>
							<th className="pb-3">Candidatures</th>
							<th className="pb-3">Date</th>
							<th className="pb-3 text-right">Actions</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 text-sm">
						<tr className="hover:bg-gray-50">
							<td className="py-4 font-medium">Développeur React Junior</td>
							<td className="py-4"><span className="px-2 py-1 rounded bg-green-100 text-green-700 text-xs">Actif</span></td>
							<td className="py-4 text-gray-600">12</td>
							<td className="py-4 text-gray-500">15/05/2024</td>
							<td className="py-4 text-right space-x-2">
								<button className="text-blue-600 hover:underline text-xs">Modifier</button>
								<button className="text-red-600 hover:underline text-xs">Archiver</button>
							</td>
						</tr>
						<tr className="hover:bg-gray-50">
							<td className="py-4 font-medium">DevOps Engineer</td>
							<td className="py-4"><span className="px-2 py-1 rounded bg-gray-100 text-gray-600 text-xs">Archivé</span></td>
							<td className="py-4 text-gray-600">28</td>
							<td className="py-4 text-gray-500">01/04/2024</td>
							<td className="py-4 text-right space-x-2">
								<button className="text-blue-600 hover:underline text-xs">Modifier</button>
								<button className="text-red-600 hover:underline text-xs">Archiver</button>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</section>
	);
}
