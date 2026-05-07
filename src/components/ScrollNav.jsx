import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'Accueil', icon: '🏠' },
  { id: 'comment-ca-marche', label: 'Comment ça marche', icon: '⚙️' },
  { id: 'offres', label: 'Offres', icon: '💼' },
  { id: 'pourquoi-nous', label: 'Pourquoi nous', icon: '✨' },
];

export default function ScrollNav() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150; // Offset pour le header

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden xl:flex flex-col items-center gap-4">
      {/* Ligne verticale de connexion */}
      <div className="w-0.5 h-48 bg-gradient-to-b from-transparent via-blue-500/30 to-transparent" />
      
      {/* Dots de navigation */}
      <div className="absolute inset-0 flex flex-col items-center justify-between py-2">
        {sections.map((section, index) => {
          const isActive = activeSection === section.id;
          return (
            <motion.button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              whileHover={{ scale: 1.2, x: -4 }}
              whileTap={{ scale: 0.9 }}
              className="group relative flex items-center gap-3"
            >
              {/* Tooltip au hover */}
              <span className={`absolute right-8 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${isActive ? 'opacity-100' : ''}`}>
                {section.label}
              </span>
              
              {/* Dot */}
              <motion.div
                className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                  isActive 
                    ? 'bg-blue-500 border-blue-300 shadow-lg shadow-blue-500/50' 
                    : 'bg-transparent border-gray-500 hover:border-blue-400'
                }`}
                animate={isActive ? { scale: [1, 1.3, 1] } : {}}
                transition={{ duration: 0.3 }}
              />
              
              {/* Ligne de progression animée */}
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute left-0 w-0.5 h-6 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
      
      {/* Flèche "Retour en haut" */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.9 }}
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