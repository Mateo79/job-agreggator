import { useState } from 'react';

export default function LandingPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-white">
            {/* ===== HEADER ===== */}
            <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-900 via-blue-800 to-gray-900 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <span className="text-xl font-bold text-white">JobAggregator</span>
                        </div>

                        {/* Navigation Desktop */}
                        <nav className="hidden md:flex items-center gap-8">
                            <a href="#" className="text-white font-medium border-b-2 border-white pb-1">Accueil</a>
                            <a href="#recruteurs" className="text-gray-200 hover:text-white transition font-medium">Recruteurs</a>
                            <a href="#offres" className="text-gray-200 hover:text-white transition font-medium">Offres</a>
                            <a href="#candidature" className="text-gray-200 hover:text-white transition font-medium">Candidature</a>
                        </nav>

                        {/* Boutons */}
                        <div className="hidden md:flex items-center gap-4">
                            <select className="bg-transparent text-gray-200 border-none cursor-pointer hover:text-white focus:outline-none">
                                <option value="fr">Français</option>
                                <option value="en">English</option>
                            </select>
                            <a href="/login" className="text-gray-200 hover:text-white font-medium transition flex items-center gap-1">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                Connexion
                            </a>
                        </div>

                        {/* Menu Mobile */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden p-2 text-white hover:text-blue-300"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>

                    {/* Menu Mobile Déroulant */}
                    {isMenuOpen && (
                        <div className="md:hidden py-4 border-t border-blue-700">
                            <a href="#" className="block py-2 text-white font-medium">Accueil</a>
                            <a href="#recruteurs" className="block py-2 text-gray-200 hover:text-white">Recruteurs</a>
                            <a href="#offres" className="block py-2 text-gray-200 hover:text-white">Offres</a>
                            <a href="#candidature" className="block py-2 text-gray-200 hover:text-white">Candidature</a>
                            <a href="/login" className="block py-2 text-blue-300 font-medium">Se connecter</a>
                            <a href="/register" className="block py-2 text-blue-300 font-medium">S'inscrire</a>
                        </div>
                    )}
                </div>
            </header>
            <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20 lg:py-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Texte */}
                        <div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                                Trouve ton stage<br />
                                ou ton emploi <span className="text-blue-600">facilement</span>
                            </h1>
                            <p className="text-lg text-gray-600 mb-8">
                                Postule à des offres adaptées à ton profil en quelques clics
                            </p>

                            {/*Barre de recherche*/}
                            <div className="bg-white p-2 rounded-xl shadow-lg border border-gray-200 mb-6">
                                <div className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-gray-400 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    <input
                                        type="text"
                                        placeholder="Rechercher une offre, un poste, une entreprise..."
                                        className="flex-1 px-3 py-2 outline-none text-gray-700"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <a href="#offres" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition shadow-lg text-center">
                                    Voir les offres
                                </a>
                                <a href="/register" className="px-8 py-3 bg-white hover:bg-gray-50 text-blue-600 font-semibold rounded-xl border-2 border-blue-600 transition text-center">
                                    Créer un compte
                                </a>
                            </div>
                        </div>

                        {/*Illustration*/}
                        <div className="hidden lg:block">
                            <div className="relative">
                                <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-200">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                                            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                            </div>
                                            <div className="flex-1">
                                                <div className="h-2 bg-gray-300 rounded w-3/4 mb-2"></div>
                                                <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                                            </div>
                                            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                            <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center">
                                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                            </div>
                                            <div className="flex-1">
                                                <div className="h-2 bg-gray-300 rounded w-3/4 mb-2"></div>
                                                <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                            <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center">
                                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                            </div>
                                            <div className="flex-1">
                                                <div className="h-2 bg-gray-300 rounded w-3/4 mb-2"></div>
                                                <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Éléments décoratifs */}
                                <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
                                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/*Comment çà marche ?*/}
            <section id="comment-ca-marche" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-16">
                        Comment ça marche ?
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                                1
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Crée ton profil</h3>
                            <p className="text-gray-600 text-sm">
                                Inscris-toi et complète ton profil en quelques minutes
                            </p>
                        </div>
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                                2
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Cherche une offre</h3>
                            <p className="text-gray-600 text-sm">
                                Parcourir les centaines d'offres qui te correspondent
                            </p>
                        </div>
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                                3
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Postule facilement</h3>
                            <p className="text-gray-600 text-sm">
                                Envoie ta candidature en un clic et suis son avancement
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/*Offre récente*/}
            <section id="offres" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Offres récentes
                        </h2>
                        <a href="#" className="text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
                            Voir toutes les offres
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </a>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition border border-gray-200">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                    <span className="text-red-600 font-bold text-xs">AIR</span>
                                </div>
                                <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">Full-time</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">Développeur Fullstack</h3>
                            <p className="text-gray-600 text-sm mb-3">Airbnb</p>
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Paris, France
                            </div>
                            <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">
                                Voir l'offre
                            </button>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition border border-gray-200">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                    <span className="text-orange-700 font-bold text-xs">AMZ</span>
                                </div>
                                <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">CDI</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">Data Scientist</h3>
                            <p className="text-gray-600 text-sm mb-3">Amazon</p>
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Luxembourg, Luxembourg
                            </div>
                            <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">
                                Voir l'offre
                            </button>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition border border-gray-200">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                    <span className="text-green-600 font-bold text-xs">SPT</span>
                                </div>
                                <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">CDI</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">Product Manager</h3>
                            <p className="text-gray-600 text-sm mb-3">Spotify</p>
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Paris, France
                            </div>
                            <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">
                                Voir l'offre
                            </button>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition border border-gray-200">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <span className="text-blue-600 font-bold text-xs">MSF</span>
                                </div>
                                <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">CDI</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">Ingénieur Logiciel</h3>
                            <p className="text-gray-600 text-sm mb-3">Microsoft</p>
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Issy-les-Moulineaux, France
                            </div>
                            <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">
                                Voir l'offre
                            </button>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition border border-gray-200">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <span className="text-blue-800 font-bold text-xs">IBM</span>
                                </div>
                                <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">Freelance</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">Business Analyst</h3>
                            <p className="text-gray-600 text-sm mb-3">IBM</p>
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Bois-Colombes, France
                            </div>
                            <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">
                                Voir l'offre
                            </button>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition border border-gray-200">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                    <span className="text-red-600 font-bold text-xs">GGL</span>
                                </div>
                                <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">CDI</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">UX/UI Designer</h3>
                            <p className="text-gray-600 text-sm mb-3">Google</p>
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Paris, France
                            </div>
                            <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">
                                Voir l'offre
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/*Candidat x recruteur*/}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        {/*Candidat*/}
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">Tu es candidat ?</h3>
                            </div>
                            <p className="text-gray-600 mb-6">
                                Crée ton profil et trouve l'opportunité qui correspond à tes compétences.
                            </p>
                            <a href="/register" className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition">
                                Voir les offres
                            </a>
                        </div>

                        {/*Recruteur*/}
                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">Tu es recruteur ?</h3>
                            </div>
                            <p className="text-gray-600 mb-6">
                                Publie tes offres et trouve les meilleurs talents rapidement.
                            </p>
                            <a href="/register" className="inline-block px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition">
                                Publier une offre
                            </a>
                        </div>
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
                        {/* Carte 1 */}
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

            {/*Ils nous font confiance*/}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h3 className="text-xl font-bold text-gray-900 text-center mb-8">Ils nous font confiance</h3>
                    <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
                        <div className="text-2xl font-bold text-gray-700">Google</div>
                        <div className="text-2xl font-bold text-gray-700">Microsoft</div>
                        <div className="text-2xl font-bold text-gray-700">Airbnb</div>
                        <div className="text-2xl font-bold text-gray-700">Amazon</div>
                        <div className="text-2xl font-bold text-gray-700">LinkedIn</div>
                        <div className="text-2xl font-bold text-gray-700">Spotify</div>
                    </div>
                </div>
            </section>

            {/*chiffres et témoignage*/}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/*Témoignage*/}
                        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Ce que disent nos utilisateurs</h3>
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center shrink-0">
                                        <span className="text-gray-600 font-bold">SM</span>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1 mb-2">
                                            {[...Array(5)].map((_, i) => (
                                                <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-.39 1.337.588 1.81l3.462 0a1 1 0 00.95-.69l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z" />
                                                </svg>
                                            ))}
                                        </div>
                                        <p className="text-gray-600 mb-2">
                                            "Grâce à cette plateforme, j'ai trouvé mon stage de fin d'études en seulement 2 semaines !"
                                        </p>
                                        <p className="text-sm font-semibold text-gray-900">Sophie Martin</p>
                                        <p className="text-sm text-gray-500">Étudiante en Informatique</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/*Chiffres*/}
                        <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-2xl text-white">
                            <h3 className="text-2xl font-bold mb-6">En quelques chiffres</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold">+500</p>
                                        <p className="text-sm text-blue-200">Offres disponibles</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold">+2000</p>
                                        <p className="text-sm text-blue-200">Candidats inscrits</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold">+100</p>
                                        <p className="text-sm text-blue-200">Entreprises partenaires</p>
                                    </div>
                                </div>
                            </div>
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

            {/*footer*/}
            <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-5 gap-8 mb-8">
                        <div className="md:col-span-2">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <span className="text-xl font-bold text-white">JOB</span>
                            </div>
                            <p className="text-sm mb-4">
                                La plateforme de recherche d'emploi transparente et respectueuse des candidats.
                            </p>
                            <div className="flex gap-4">
                                <a href="#" className="text-gray-400 hover:text-white transition">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                </a>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">À propos</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-blue-400 transition">Qui sommes-nous</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition">Carrières</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition">Presse</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">Légal</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-blue-400 transition">CGU</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition">Confidentialité</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition">Cookies</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">Contact</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-blue-400 transition">Nous contacter</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition">FAQ</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition">Aide</a></li>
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
