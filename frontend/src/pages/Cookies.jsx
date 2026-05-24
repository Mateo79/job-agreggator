import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function Cookies() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<div className="flex flex-col min-h-screen bg-gray-50">
			<Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
			<main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
				<div className="bg-white p-8 rounded-xl border border-gray-200">
					<h1 className="text-3xl font-bold text-gray-900 mb-6">Politique des Cookies</h1>
					<p className="text-gray-600 leading-relaxed mb-4">
						Git Your Job utilise des cookies strictement nécessaires au fonctionnement de la plateforme et à la sécurité de votre compte.
					</p>
					<h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">Types de cookies utilisés</h2>
					<ul className="list-disc pl-5 text-gray-600 space-y-2 mb-6">
						<li><strong>Authentification :</strong> Token JWT stocké de manière sécurisée pour maintenir votre session.</li>
						<li><strong>Préférences :</strong> Langue, thème, et filtres de recherche sauvegardés localement.</li>
						<li><strong>Analytique (désactivé par défaut) :</strong> Aucune mesure d'audience externe n'est activée dans la version projet.</li>
					</ul>
					<p className="text-gray-600 mb-4">
						Vous pouvez gérer vos préférences directement depuis les paramètres de votre navigateur ou la section "Paramètres" de votre compte.
					</p>
				</div>
			</main>
			<Footer />
		</div>
	);
}
