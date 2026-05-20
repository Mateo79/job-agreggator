export default function CompanyApplicationsHeader() {
	return (
		<section className="bg-white p-6 rounded-xl border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
			<div>
				<h1 className="text-2xl font-bold text-gray-900">Candidatures reçues</h1>
				<p className="text-gray-500 mt-1">Suivez et gérez les profils qui ont postulé à vos offres.</p>
			</div>
			<div className="px-4 py-2 bg-yellow-50 text-yellow-700 rounded-lg border border-yellow-200 font-medium text-sm">
				8 candidatures en attente
			</div>
		</section>
	);
}
