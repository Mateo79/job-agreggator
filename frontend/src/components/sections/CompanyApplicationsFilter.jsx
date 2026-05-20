export default function CompanyApplicationsFilter() {
	return (
		<section className="bg-white p-4 rounded-xl border border-gray-200">
			<div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
				<label className="text-sm font-medium text-gray-700">Filtrer par offre :</label>
				<select className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm w-full sm:w-auto">
					<option value="all">Toutes les offres</option>
					<option value="react-junior">Développeur React Junior</option>
					<option value="data-stage">Data Analyst Stage</option>
					<option value="devops">DevOps Engineer</option>
				</select>
			</div>
		</section>
	);
}
