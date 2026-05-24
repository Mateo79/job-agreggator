import { FiUsers, FiBriefcase, FiTrendingUp, FiClock } from 'react-icons/fi';
import { TbSectionSign } from 'react-icons/tb';

export default function StatsOverview() {
	return (
		<section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
			<div className="bg-white p-5 rounded-xl border border-gray-200">
				<div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
					<FiUsers size={24} />
				</div>
				<p className="text-2xl font-bold text-gray-900">1,240</p>
				<p className="text-sm text-gray-500 mt-1">Utilisateurs actifs</p>
			</div>

			<div className="bg-white p-5 rounded-xl border border-gray-200">
				<div className="w-12 h-12 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center mb-3">
					<FiBriefcase size={24} />
				</div>
				<p className="text-2xl font-bold text-gray-900">892</p>
				<p className="text-sm text-gray-500 mt-1">Offres publiées</p>
			</div>
		</section>
	);
}
