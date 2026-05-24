import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function Help() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<div className="flex flex-col min-h-screen bg-gray-50">
			<Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
			<main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
				<div className="bg-white p-8 rounded-xl border border-gray-200">
					<h1 className="text-3xl font-bold text-gray-900 mb-6">Centre d'Aide</h1>
					<p className="text-gray-600 mb-6">Trouvez rapidement des réponses ou contactez notre support technique.</p>
					
					<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
						<a href="/faq" className="p-5 border border-gray-200 rounded-lg hover:bg-gray-50 transition block">
							<h3 className="font-semibold text-gray-900 mb-1">FAQ</h3>
							<p className="text-sm text-gray-500">Questions courantes</p>
						</a>
						<a href="/contact" className="p-5 border border-gray-200 rounded-lg hover:bg-gray-50 transition block">
							<h3 className="font-semibold text-gray-900 mb-1">Contact</h3>
							<p className="text-sm text-gray-500">Formulaire & email</p>
						</a>
						<a href="/docs" className="p-5 border border-gray-200 rounded-lg hover:bg-gray-50 transition block">
							<h3 className="font-semibold text-gray-900 mb-1">Documentation</h3>
							<p className="text-sm text-gray-500">Guides techniques</p>
						</a>
					</div>
					
					<div className="p-6 bg-blue-50 rounded-lg border border-blue-100">
						<h2 className="text-lg font-semibold text-blue-800 mb-2">Vous êtes développeur ?</h2>
						<p className="text-blue-700 text-sm">
							Le projet est open source. Consultez le dépôt GitHub pour contribuer, signaler un bug ou proposer une amélioration.
						</p>
					</div>
				</div>
			</main>
			<Footer />
		</div>
	);
}
