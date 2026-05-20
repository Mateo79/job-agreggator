export default function CompanyApplicationsList() {
	return (
		<section className="bg-white p-6 rounded-xl border border-gray-200">
			<div className="overflow-x-auto">
				<table className="w-full text-left border-collapse">
					<thead className="border-b border-gray-200 text-sm text-gray-500">
						<tr>
							<th className="pb-3">Candidat</th>
							<th className="pb-3">Poste visé</th>
							<th className="pb-3">Date</th>
							<th className="pb-3">Statut</th>
							<th className="pb-3 text-right">Actions</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 text-sm">
						<tr className="hover:bg-gray-50">
							<td className="py-4 font-medium">Lucas Martin</td>
							<td className="py-4 text-gray-600">Développeur React Junior</td>
							<td className="py-4 text-gray-500">18/05/2024</td>
							<td className="py-4"><span className="px-2 py-1 rounded bg-blue-100 text-blue-700 text-xs">Nouveau</span></td>
							<td className="py-4 text-right space-x-2">
								<button className="text-blue-600 hover:underline text-xs">Voir profil</button>
								<button className="text-gray-600 hover:underline text-xs">CV</button>
								<button className="text-yellow-600 hover:underline text-xs">Changer statut</button>
							</td>
						</tr>
						<tr className="hover:bg-gray-50">
							<td className="py-4 font-medium">Thomas Petit</td>
							<td className="py-4 text-gray-600">DevOps Engineer</td>
							<td className="py-4 text-gray-500">10/05/2024</td>
							<td className="py-4"><span className="px-2 py-1 rounded bg-green-100 text-green-700 text-xs">Retenu</span></td>
							<td className="py-4 text-right space-x-2">
								<button className="text-blue-600 hover:underline text-xs">Voir profil</button>
								<button className="text-gray-600 hover:underline text-xs">CV</button>
								<button className="text-yellow-600 hover:underline text-xs">Changer statut</button>
							</td>
						</tr>
						<tr className="hover:bg-gray-50">
							<td className="py-4 font-medium">Emma Leroy</td>
							<td className="py-4 text-gray-600">Développeur React Junior</td>
							<td className="py-4 text-gray-500">08/05/2024</td>
							<td className="py-4"><span className="px-2 py-1 rounded bg-red-100 text-red-700 text-xs">Refusé</span></td>
							<td className="py-4 text-right space-x-2">
								<button className="text-blue-600 hover:underline text-xs">Voir profil</button>
								<button className="text-gray-600 hover:underline text-xs">CV</button>
								<button className="text-yellow-600 hover:underline text-xs">Changer statut</button>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</section>
	);
}
