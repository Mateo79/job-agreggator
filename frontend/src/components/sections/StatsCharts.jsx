import {
	BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
	XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const COLORS = ['#2563eb', '#7c3aed', '#10b981', '#f59e0b', '#ef4444'];

const dataOffresParMois = [
	{ mois: 'Jan', offres: 45 },
	{ mois: 'Fév', offres: 52 },
	{ mois: 'Mar', offres: 68 },
	{ mois: 'Avr', offres: 85 },
	{ mois: 'Mai', offres: 92 },
	{ mois: 'Juin', offres: 78 }
];

const dataCandidaturesParStatut = [
	{ nom: 'En cours', value: 45 },
	{ nom: 'Entretien', value: 25 },
	{ nom: 'Accepté', value: 15 },
	{ nom: 'Refusé', value: 15 }
];

const dataSalaireParTech = [
	{ tech: 'React', salaire: 42000 },
	{ tech: 'Node.js', salaire: 45000 },
	{ tech: 'Python', salaire: 43000 },
	{ tech: 'Java', salaire: 41000 },
	{ tech: 'DevOps', salaire: 48000 }
];

export default function StatsCharts() {
	return (
		<div className="space-y-6">
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<div className="bg-white p-6 rounded-xl border border-gray-200">
					<h3 className="text-lg font-bold text-gray-900 mb-4">Offres publiées par mois</h3>
					<ResponsiveContainer width="100%" height={300}>
						<BarChart data={dataOffresParMois}>
							<CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
							<XAxis dataKey="mois" stroke="#6b7280" />
							<YAxis stroke="#6b7280" />
							<Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb' }} />
							<Bar dataKey="offres" fill="#2563eb" radius={[4, 4, 0, 0]} />
						</BarChart>
					</ResponsiveContainer>
				</div>
			</div>

			<div className="bg-white p-6 rounded-xl border border-gray-200">
				<h3 className="text-lg font-bold text-gray-900 mb-4">Salaire moyen par technologie</h3>
				<ResponsiveContainer width="100%" height={300}>
					<LineChart data={dataSalaireParTech}>
						<CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
						<XAxis dataKey="tech" stroke="#6b7280" />
						<YAxis stroke="#6b7280" />
						<Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb' }} />
						<Line type="monotone" dataKey="salaire" stroke="#7c3aed" strokeWidth={3} dot={{ fill: '#7c3aed', r: 5 }} />
					</LineChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
}
