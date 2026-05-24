import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function AboutUs() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<div className="flex flex-col min-h-screen bg-gray-50">
			<Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
			<main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
				<div className="bg-white p-8 rounded-xl border border-gray-200">
					<h1 className="text-3xl font-bold text-gray-900 mb-6">Qui sommes-nous ?</h1>
					<p className="text-gray-600 leading-relaxed mb-4">
						Git Your Job est un projet conçu et développé par une équipe d'étudiants de l'école Epitech, dans le cadre du projet pédagogique "Job Aggregator". Notre ambition était de créer une solution concrète, fonctionnelle et sécurisée pour simplifier la recherche d'emploi dans le secteur tech.
					</p>
					<p className="text-gray-600 leading-relaxed mb-4">
						Nous avons intégré l'API WeLoveDevs pour centraliser les offres, développé un moteur de recommandation léger, et mis en place une architecture complète (frontend, backend, base de données, CI/CD) tout en respectant les standards de cybersécurité et d'accessibilité.
					</p>
					<div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-100">
						<h2 className="text-xl font-semibold text-blue-800 mb-2">Notre mission</h2>
						<p className="text-blue-700">
							Démocratiser l'accès aux opportunités tech en offrant une interface transparente, rapide et adaptée aux développeurs juniors, étudiants et profils en reconversion.
						</p>
					</div>
				</div>
			</main>
			<Footer />
		</div>
	);
}
