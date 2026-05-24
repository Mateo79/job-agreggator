import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function Contact() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<div className="flex flex-col min-h-screen bg-gray-50">
			<Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
			<main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
				<div className="bg-white p-8 rounded-xl border border-gray-200">
					<h1 className="text-3xl font-bold text-gray-900 mb-6">Nous contacter</h1>
					<p className="text-gray-600 mb-6">Une question, un bug ou une suggestion ? Remplissez le formulaire ci-dessous ou envoyez-nous un email directement.</p>
					
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div className="space-y-4">
							<input type="text" placeholder="Votre nom" className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
							<input type="email" placeholder="Votre email" className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
							<textarea rows="5" placeholder="Votre message" className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"></textarea>
							<button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">Envoyer le message</button>
						</div>
						<div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
							<h2 className="text-lg font-semibold text-gray-900 mb-3">Informations</h2>
							<p className="text-gray-600 mb-2"><strong>Email :</strong> contact@gityourjob.dev</p>
							<p className="text-gray-600 mb-4"><strong>Adresse :</strong> Epitech Lille, France</p>
							<p className="text-gray-500 text-sm">Temps de réponse moyen : 24 à 48h ouvrées.</p>
						</div>
					</div>
				</div>
			</main>
			<Footer />
		</div>
	);
}
