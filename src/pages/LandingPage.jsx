import { useState } from 'react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-900 via-blue-800 to-gray-900 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">JobAggregator</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#fonctionnalites" className="text-gray-200 hover:text-white transition font-medium">Fonctionnalités</a>
              <a href="#pourquoi-nous" className="text-gray-200 hover:text-white transition font-medium">Pourquoi nous</a>
              <a href="#comment-ca-marche" className="text-gray-200 hover:text-white transition font-medium">Comment ça marche</a>
            </nav>

            {/* Boutons */}
            <div className="hidden md:flex items-center gap-4">
              <a href="/login" className="text-gray-200 hover:text-white font-medium transition">
                Se connecter
              </a>
              <a href="/register" className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-white font-medium rounded-lg transition shadow-md">
                S'inscrire
              </a>
            </div>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white hover:text-blue-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-blue-700">
              <a href="#fonctionnalites" className="block py-2 text-gray-200 hover:text-white">Fonctionnalités</a>
              <a href="#pourquoi-nous" className="block py-2 text-gray-200 hover:text-white">Pourquoi nous</a>
              <a href="/login" className="block py-2 text-blue-300 font-medium">Se connecter</a>
              <a href="/register" className="block py-2 text-blue-300 font-medium">S'inscrire</a>
            </div>
          )}
        </div>
      </header>
      <section className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-blue-800 py-20 lg:py-32 overflow-hidden">
        {/* Effet de fond */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Trouvez votre stage ou emploi<br />
            <span className="text-blue-400">en toute transparence</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Une plateforme qui met fin aux offres fantômes, aux salaires cachés et aux entreprises qui ghostent. 
            Ici, la transparence n'est pas une option.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/register" className="px-8 py-3 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-xl transition shadow-lg hover:shadow-xl hover:scale-105">
              Commencer gratuitement
            </a>
            <a href="#fonctionnalites" className="px-8 py-3 bg-white hover:bg-gray-100 text-blue-900 font-semibold rounded-xl transition shadow-lg">
              Découvrir nos fonctionnalités
            </a>
          </div>
        </div>
      </section>

      {/*Pourquoi nous ?*/}
      <section id="pourquoi-nous" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pourquoi choisir JobAggregator ?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Nous avons créé une plateforme qui respecte les candidats et valorise la transparence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white border-2 border-gray-200 rounded-2xl hover:border-blue-600 transition duration-300 shadow-sm hover:shadow-lg">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-4 shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Salaires toujours affichés</h3>
              <p className="text-gray-600">
                Fini les offres sans fourchette de salaire. Chez nous, la transparence salariale est obligatoire.
              </p>
            </div>
            <div className="p-6 bg-white border-2 border-gray-200 rounded-2xl hover:border-blue-600 transition duration-300 shadow-sm hover:shadow-lg">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-4 shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Processus clairs</h3>
              <p className="text-gray-600">
                Chaque entreprise décrit ses étapes de recrutement. Vous savez exactement à quoi vous attendre.
              </p>
            </div>
            <div className="p-6 bg-white border-2 border-gray-200 rounded-2xl hover:border-blue-600 transition duration-300 shadow-sm hover:shadow-lg">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-4 shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Délais de réponse garantis</h3>
              <p className="text-gray-600">
                Les entreprises s'engagent sur un délai de réponse. Fini le ghosting après un entretien.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/*Fonctionalité*/}
      <section id="fonctionnalites" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Des fonctionnalités pensées pour vous
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tout ce dont vous avez besoin pour trouver le job de vos rêves, sans perdre de temps.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition border border-blue-100">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Recherche intelligente</h3>
                  <p className="text-gray-600">
                    Filtrez par tech stack, salaire, remote, et bien plus. Trouvez exactement ce que vous cherchez.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition border border-blue-100">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Profil vérifié</h3>
                  <p className="text-gray-600">
                    Obtenez des badges de compétences certifiés et démarquez-vous des autres candidats.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition border border-blue-100">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Suivi de candidatures</h3>
                  <p className="text-gray-600">
                    Suivez en temps réel l'état de vos candidatures : reçue, en étude, entretien, réponse.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition border border-blue-100">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Matching intelligent</h3>
                  <p className="text-gray-600">
                    Recevez uniquement les offres qui correspondent à vos critères et compétences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Cpmment sa marche ?*/}
      <section id="comment-ca-marche" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Comment ça marche ?
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Trouvez votre prochain job en 3 étapes simples.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                1
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Créez votre profil</h3>
              <p className="text-gray-300">
                Inscrivez-vous gratuitement et complétez votre profil avec vos compétences et préférences.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                2
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Explorez les offres</h3>
              <p className="text-gray-300">
                Parcourez les offres transparentes avec salaires, processus et délais de réponse affichés.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                3
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Postulez en confiance</h3>
              <p className="text-gray-300">
                Candidatez en 1 clic et suivez vos candidatures en temps réel jusqu'à la réponse.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Prêt à trouver le job de vos rêves ?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Rejoignez des milliers de candidats qui ont déjà choisi la transparence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/register" className="px-8 py-3 bg-white hover:bg-gray-100 text-blue-900 font-semibold rounded-xl transition shadow-lg hover:scale-105">
              Créer un compte gratuit
            </a>
            <a href="/login" className="px-8 py-3 bg-blue-700 hover:bg-blue-600 text-white font-semibold rounded-xl transition border-2 border-blue-500">
              Déjà inscrit ? Se connecter
            </a>
          </div>
        </div>
      </section>

      {/*Footer*/}
      <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">JobAggregator</h3>
              <p className="text-sm">
                La plateforme de recherche d'emploi transparente et respectueuse des candidats.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Produit</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#fonctionnalites" className="hover:text-blue-400 transition">Fonctionnalités</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Tarifs</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Pour les entreprises</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Ressources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition">Blog</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Guides</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Aide</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Légal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition">Confidentialité</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Conditions</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 JobAggregator. Projet étudiant Epitech. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
