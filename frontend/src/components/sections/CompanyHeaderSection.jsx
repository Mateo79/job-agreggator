export default function CompanyHeaderSection({ onCreateClick }) {
	return (
		<section className="bg-white p-6 rounded-xl border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
			<div>
				<h1 className="text-2xl font-bold text-gray-900">Espace Entreprise</h1>
				<p className="text-gray-500 mt-1">Gérez vos offres et suivez vos candidatures.</p>
			</div>
			<button
				onClick={onCreateClick}
				className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2 font-medium"
			>
				<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
				</svg>
				Publier une offre
			</button>
		</section>
	);
}
