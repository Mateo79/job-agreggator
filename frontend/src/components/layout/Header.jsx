import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RxHamburgerMenu } from "react-icons/rx";
import { RxCross1 } from "react-icons/rx";
import ProfileDropdown from '../sections/ProfileDropdown';

export default function Header({ isMenuOpen, onToggleMenu, onNavigate }) {
  // To backend
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const handleLogout = () => {
    console.log('Déconnexion en cours...');
    window.location.href = '/';
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-900 via-blue-800 to-gray-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <a href='/#'>
            <motion.div whileHover={{ scale: 1.07 }} className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate?.('hero')}>
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-2xl">🚀</div>
              <span className="text-xl font-bold text-white">Git Your Job</span>
            </motion.div>
          </a>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <motion.button onClick={() => onNavigate?.('hero')} whileHover={{ y: -3 }} className="text-white border-b-2 border-white pb-1 font-medium">Accueil</motion.button>
            <motion.button onClick={() => onNavigate?.('comment-ca-marche')} whileHover={{ y: -2 }} className="text-gray-200 hover:text-white font-medium transition">Comment ça marche</motion.button>
            <motion.button onClick={() => onNavigate?.('offres')} whileHover={{ y: -4 }} className="text-gray-200 hover:text-white font-medium transition">Offres</motion.button>
            <motion.button onClick={() => onNavigate?.('pourquoi-nous')} whileHover={{ y: -2.5 }} className="text-gray-200 hover:text-white font-medium transition">Pourquoi nous</motion.button>
          </nav>

          {/* Language + Profil */}
          <div className="hidden md:flex items-center gap-4">
            <select className="bg-transparent text-gray-200 border-none cursor-pointer hover:text-white focus:outline-none">
              <option value="fr">Français</option>
              <option value="en">English</option>
              <option value="it">Italien</option>
              <option value="ch">Chinois</option>
              <option value="jp">Japonais</option>
            </select>

            {/* Bouton profil */}
            <div className="relative">
              <motion.button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 text-gray-200 hover:text-white transition"
              >
                {isProfileOpen ? <RxCross1 /> : <RxHamburgerMenu />}
              </motion.button>

              <AnimatePresence>
                {isProfileOpen && (
                  <ProfileDropdown
                    isOpen={isProfileOpen}
                    onClose={() => setIsProfileOpen(false)}
                    onNavigate={(page) => window.location.href = `/${page}`}
                    onLogout={handleLogout}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bouton menu mobile */}
          <motion.button whileTap={{ scale: 0.93 }} onClick={onToggleMenu} className="md:hidden p-2 text-white hover:text-blue-300 text-xl">
            {isProfileOpen ? <RxCross1 /> : <RxHamburgerMenu />}
          </motion.button>
        </div>

        {/* Menu mobile déroulant */}
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="md:hidden py-4 border-t border-blue-700">
            <button onClick={() => { onNavigate?.('hero'); onToggleMenu?.(false); }} className="block py-2 text-white font-medium w-full text-left">Accueil</button>
            <button onClick={() => { onNavigate?.('comment-ca-marche'); onToggleMenu?.(false); }} className="block py-2 text-gray-200 hover:text-white w-full text-left">Comment ça marche</button>
            <button onClick={() => { onNavigate?.('offres'); onToggleMenu?.(false); }} className="block py-2 text-gray-200 hover:text-white w-full text-left">Offres</button>
            <button onClick={() => { onNavigate?.('pourquoi-nous'); onToggleMenu?.(false); }} className="block py-2 text-gray-200 hover:text-white w-full text-left">Pourquoi nous</button>
            <a href="/login" className="block py-2 text-blue-300 font-medium">Se connecter</a>
            <a href="/register" className="block py-2 text-blue-300 font-medium">S'inscrire</a>
          </motion.div>
        )}
      </div>
    </header>
  );
}
