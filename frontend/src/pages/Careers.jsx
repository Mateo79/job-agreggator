import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function Careers() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<div className="flex flex-col min-h-screen bg-gray-50">
			<Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
			<main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
				<div className="bg-white p-8 rounded-xl border border-gray-200">
					<h1 className="text-3xl font-bold text-gray-900 mb-6">Carrières</h1>
					<p className="text-gray-600 leading-relaxed mb-4">
						Git Your Job est actuellement un projet étudiant et ne recrute pas à ce stade. Cependant, nous sommes passionnés par l'innovation tech et l'open source.
					</p>
					<p className="text-gray-600 leading-relaxed mb-6">
						Si notre plateforme évolue vers une version production, nous chercherons des profils techniques (frontend, backend, data, DevOps) partageant notre vision d'un recrutement plus humain et transparent.
					</p>
					<div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
						<h2 className="text-lg font-semibold text-gray-900 mb-2">Restez informés</h2>
						<p className="text-gray-600 text-sm">
							Suivez nos avancées sur GitHub ou contactez-nous si vous souhaitez contribuer au projet.
						</p>
					</div>
				</div>
			</main>
			<Footer />
		</div>
	);
}
