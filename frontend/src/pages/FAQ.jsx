import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function FAQ() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<div className="flex flex-col min-h-screen bg-gray-50">
			<Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
			<main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
				<div className="bg-white p-8 rounded-xl border border-gray-200">
					<h1 className="text-3xl font-bold text-gray-900 mb-6">Questions Fréquentes</h1>
					
					<div className="space-y-4">
						<div className="p-4 border border-gray-200 rounded-lg">
							<h2 className="font-semibold text-gray-900 mb-1">Git Your Job est-il gratuit ?</h2>
							<p className="text-gray-600 text-sm">Oui, la plateforme est entièrement gratuite pour les candidats et les entreprises durant la phase projet.</p>
						</div>
						<div className="p-4 border border-gray-200 rounded-lg">
							<h2 className="font-semibold text-gray-900 mb-1">D'où viennent les offres d'emploi ?</h2>
							<p className="text-gray-600 text-sm">Elles sont importées via l'API officielle de WeLoveDevs, avec un partenariat étudiant dédié, puis normalisées avant affichage.</p>
						</div>
						<div className="p-4 border border-gray-200 rounded-lg">
							<h2 className="font-semibold text-gray-900 mb-1">Comment fonctionne la recommandation IA ?</h2>
							<p className="text-gray-600 text-sm">Un modèle léger analyse vos compétences et préférences pour classer les offres par pertinence. Aucune donnée n'est envoyée à des API externes.</p>
						</div>
						<div className="p-4 border border-gray-200 rounded-lg">
							<h2 className="font-semibold text-gray-900 mb-1">Puis-je supprimer mon compte ?</h2>
							<p className="text-gray-600 text-sm">Oui, via la section Paramètres. Toutes vos données sont alors effacées conformément au RGPD.</p>
						</div>
					</div>
				</div>
			</main>
			<Footer />
		</div>
	);
}
