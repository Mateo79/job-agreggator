import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function Terms() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<div className="flex flex-col min-h-screen bg-gray-50">
			<Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
			<main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
				<div className="bg-white p-8 rounded-xl border border-gray-200">
					<h1 className="text-3xl font-bold text-gray-900 mb-6">Conditions Générales d'Utilisation</h1>
					<p className="text-gray-600 leading-relaxed mb-4">
						En accédant à Git Your Job, vous acceptez les présentes conditions. Ce site est un projet étudiant à but pédagogique et n'a pas vocation commerciale durant sa phase de développement.
					</p>
					<h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">1. Objet</h2>
					<p className="text-gray-600 mb-4">Les CGU régissent l'utilisation de la plateforme, la création de compte, et la publication de contenus par les utilisateurs.</p>
					
					<h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">2. Responsabilités</h2>
					<p className="text-gray-600 mb-4">Les utilisateurs s'engagent à fournir des informations exactes et à ne pas publier de contenu offensant ou frauduleux. L'équipe se réserve le droit de modérer les offres et les profils.</p>
					
					<h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">3. Propriété intellectuelle</h2>
					<p className="text-gray-600 mb-4">Le code source, le design et les contenus originaux sont protégés. Les données d'offres proviennent de l'API WeLoveDevs selon les conditions de leur partenariat étudiant.</p>
					
					<p className="text-gray-500 text-sm mt-8 pt-4 border-t border-gray-200">Dernière mise à jour : Mai 2026. Projet Epitech Job Aggregator.</p>
				</div>
			</main>
			<Footer />
		</div>
	);
}
