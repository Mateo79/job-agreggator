import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function ScrollNav() {
  const [activeSection, setActiveSection] = useState('hero');

  // Effet de scroll pour détecter la section active
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;

      // Vérification de chaques sections manuellement
      const hero = document.getElementById('hero');
      if (hero && scrollPosition >= hero.offsetTop && scrollPosition < hero.offsetTop + hero.offsetHeight) {
        setActiveSection('hero');
        return;
      }

      const comment = document.getElementById('comment-ca-marche');
      if (comment && scrollPosition >= comment.offsetTop && scrollPosition < comment.offsetTop + comment.offsetHeight) {
        setActiveSection('comment-ca-marche');
        return;
      }

      const offres = document.getElementById('offres');
      if (offres && scrollPosition >= offres.offsetTop && scrollPosition < offres.offsetTop + offres.offsetHeight) {
        setActiveSection('offres');
        return;
      }

      const pourquoi = document.getElementById('pourquoi-nous');
      if (pourquoi && scrollPosition >= pourquoi.offsetTop && scrollPosition < pourquoi.offsetTop + pourquoi.offsetHeight) {
        setActiveSection('pourquoi-nous');
        return;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fonction de scroll fluide vers une section
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    // Animation des bouttons
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden xl:flex flex-col items-center gap-4">
      {/* Ligne verticale décorative */}
      <div className="w-0.5 h-48 bg-gradient-to-b from-transparent via-blue-500/30 to-transparent" />
      
      {/* Navigation */}
      <div className="absolute inset-0 flex flex-col items-center justify-between py-2">
        
        {/* Accueil */}
        <motion.button
          onClick={() => scrollToSection('hero')}
          whileHover={{ scale: 1.15, x: -4 }}
          whileTap={{ scale: 0.96 }}
          className="group relative flex items-center gap-3"
        >
          <span className={`absolute right-8 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${activeSection === 'hero' ? 'opacity-100' : ''}`}>
            Accueil
          </span>
          <motion.div
            className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
              activeSection === 'hero'
                ? 'bg-blue-500 border-blue-300 shadow-lg shadow-blue-500/50'
                : 'bg-transparent border-gray-500 hover:border-blue-400'
            }`}
            animate={activeSection === 'hero' ? { scale: [1, 1.25, 1] } : {}}
            transition={{ duration: 0.35 }}
          />
          {activeSection === 'hero' && (
            <motion.div
              layoutId="activeIndicator"
              className="absolute left-0 w-0.5 h-6 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          )}
        </motion.button>

        {/* Comment ça marche */}
        <motion.button
          onClick={() => scrollToSection('comment-ca-marche')}
          whileHover={{ scale: 1.18, x: -4 }}
          whileTap={{ scale: 0.94 }}
          className="group relative flex items-center gap-3"
        >
          <span className={`absolute right-8 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${activeSection === 'comment-ca-marche' ? 'opacity-100' : ''}`}>
            Comment ça marche
          </span>
          <motion.div
            className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
              activeSection === 'comment-ca-marche'
                ? 'bg-blue-500 border-blue-300 shadow-lg shadow-blue-500/50'
                : 'bg-transparent border-gray-500 hover:border-blue-400'
            }`}
            animate={activeSection === 'comment-ca-marche' ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.3 }}
          />
          {activeSection === 'comment-ca-marche' && (
            <motion.div
              layoutId="activeIndicator"
              className="absolute left-0 w-0.5 h-6 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          )}
        </motion.button>

        {/* Offres */}
        <motion.button
          onClick={() => scrollToSection('offres')}
          whileHover={{ scale: 1.12, x: -4 }}
          className="group relative flex items-center gap-3"
        >
          <span className={`absolute right-8 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${activeSection === 'offres' ? 'opacity-100' : ''}`}>
            Offres
          </span>
          <motion.div
            className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
              activeSection === 'offres'
                ? 'bg-blue-500 border-blue-300 shadow-lg shadow-blue-500/50'
                : 'bg-transparent border-gray-500 hover:border-blue-400'
            }`}
            animate={activeSection === 'offres' ? { scale: [1, 1.28, 1] } : {}}
            transition={{ duration: 0.4 }}
          />
          {activeSection === 'offres' && (
            <motion.div
              layoutId="activeIndicator"
              className="absolute left-0 w-0.5 h-6 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          )}
        </motion.button>

        {/* Pourquoi nous */}
        <motion.button
          onClick={() => scrollToSection('pourquoi-nous')}
          whileHover={{ scale: 1.16, x: -4 }}
          whileTap={{ scale: 0.97 }}
          className="group relative flex items-center gap-3"
        >
          <span className={`absolute right-8 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${activeSection === 'pourquoi-nous' ? 'opacity-100' : ''}`}>
            Pourquoi nous
          </span>
          <motion.div
            className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
              activeSection === 'pourquoi-nous'
                ? 'bg-blue-500 border-blue-300 shadow-lg shadow-blue-500/50'
                : 'bg-transparent border-gray-500 hover:border-blue-400'
            }`}
            animate={activeSection === 'pourquoi-nous' ? { scale: [1, 1.22, 1] } : {}}
            transition={{ duration: 0.32 }}
          />
          {activeSection === 'pourquoi-nous' && (
            <motion.div
              layoutId="activeIndicator"
              className="absolute left-0 w-0.5 h-6 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          )}
        </motion.button>

      </div>
      
      {/* Bouton retour en haut */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.95 }}
        className="mt-6 p-2 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-400 hover:bg-blue-600/40 transition"
        title="Retour en haut"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>
    </nav>
  );
}
