import { useNavigate } from 'react-router-dom';
import { FiClipboard, FiSettings, FiBarChart2 } from 'react-icons/fi';

export default function CompanyActionsSection() {
	const navigate = useNavigate();

	return (
		<section className="bg-white p-6 rounded-xl border border-gray-200">
			<h2 className="text-lg font-bold mb-4">Actions rapides</h2>
			<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

				<button onClick={() => navigate('/company/applications')} className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 text-left">
					<div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
						<FiClipboard size={20} />
					</div>
					<div>
						<p className="font-medium text-gray-900">Candidatures</p>
						<p className="text-xs text-gray-500">Gérer les profils</p>
					</div>
				</button>

				<button className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 text-left">
					<div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
						<FiSettings size={20} />
					</div>
					<div>
						<p className="font-medium text-gray-900">Paramètres</p>
						<p className="text-xs text-gray-500">Modifier vos infos</p>
					</div>
				</button>

				<button className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 text-left">
					<div className="w-10 h-10 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
						<FiBarChart2 size={20} />
					</div>
					<div>
						<p className="font-medium text-gray-900">Statistiques</p>
						<p className="text-xs text-gray-500">Analyses de performance</p>
					</div>
				</button>

			</div>
		</section>
	);
}
