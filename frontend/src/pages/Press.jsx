import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function Press() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<div className="flex flex-col min-h-screen bg-gray-50">
			<Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
			<main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
				<div className="bg-white p-8 rounded-xl border border-gray-200">
					<h1 className="text-3xl font-bold text-gray-900 mb-6">Presse & Médias</h1>
					<p className="text-gray-600 leading-relaxed mb-4">
						Git Your Job est un projet académique développé dans le cadre de la formation Epitech. Nous sommes ouverts aux échanges avec la communauté tech, les écoles et les plateformes partenaires.
					</p>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
						<div className="p-4 border border-gray-200 rounded-lg">
							<h3 className="font-semibold text-gray-900 mb-1">Kit Média</h3>
							<p className="text-sm text-gray-500">Logos, captures d'écran et présentation du projet disponibles sur demande.</p>
						</div>
						<div className="p-4 border border-gray-200 rounded-lg">
							<h3 className="font-semibold text-gray-900 mb-1">Contact Presse</h3>
							<p className="text-sm text-gray-500">presse@gityourjob.dev (adresse fictive pour le projet)</p>
						</div>
					</div>
				</div>
			</main>
			<Footer />
		</div>
	);
}
