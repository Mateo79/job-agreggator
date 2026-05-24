import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function Privacy() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<div className="flex flex-col min-h-screen bg-gray-50">
			<Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
			<main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
				<div className="bg-white p-8 rounded-xl border border-gray-200">
					<h1 className="text-3xl font-bold text-gray-900 mb-6">Politique de Confidentialité</h1>
					<p className="text-gray-600 leading-relaxed mb-4">
						Votre vie privée est importante. Cette politique explique comment nous collectons, utilisons et protégeons vos données dans le cadre de ce projet étudiant.
					</p>
					<h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">1. Données collectées</h2>
					<p className="text-gray-600 mb-4">Nom, email, profil professionnel, CV uploadé, préférences de recherche. Aucune donnée bancaire n'est traitée.</p>
					
					<h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">2. Utilisation des données</h2>
					<p className="text-gray-600 mb-4">Vos données servent uniquement à personnaliser votre expérience, matcher les offres et permettre la candidature. Elles ne sont jamais vendues à des tiers.</p>
					
					<h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">3. Sécurité & Conservation</h2>
					<p className="text-gray-600 mb-4">Mots de passe hashés (bcrypt), connexions HTTPS, stockage chiffré en base. Vous pouvez demander la suppression de votre compte à tout moment.</p>
					
					<p className="text-gray-500 text-sm mt-8 pt-4 border-t border-gray-200">Conforme au RGPD (cadre étudiant). Contact DPO : privacy@gityourjob.dev</p>
				</div>
			</main>
			<Footer />
		</div>
	);
}
