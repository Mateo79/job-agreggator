export default function CompanyStatsSection() {
	return (
		<section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
			<div className="bg-white p-5 rounded-xl border border-gray-200">
				<p className="text-sm text-gray-500">Offres actives</p>
				<p className="text-3xl font-bold text-gray-900 mt-1">3</p>
			</div>
			<div className="bg-white p-5 rounded-xl border border-gray-200">
				<p className="text-sm text-gray-500">Candidatures</p>
				<p className="text-3xl font-bold text-gray-900 mt-1">44</p>
			</div>
			<div className="bg-white p-5 rounded-xl border border-gray-200">
				<p className="text-sm text-gray-500">Vues totales</p>
				<p className="text-3xl font-bold text-gray-900 mt-1">1.2k</p>
			</div>
		</section>
	);
}
