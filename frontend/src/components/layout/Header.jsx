import { useState } from 'react';
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from 'framer-motion';
import { RxHamburgerMenu, RxCross1 } from "react-icons/rx";
import ProfileDropdown from '../sections/ProfileDropdown';
import Logo from '/Logo_Git_Your_Job_Without_Text.png';

export default function Header({
  isMenuOpen,
  onToggleMenu,
  onNavigate
}) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const target = location.pathname === "/dashboard" ? "/#" : "/dashboard";

  const handleClick = (e) => {
    e.preventDefault();
    navigate(target);
    onNavigate?.("hero");
  };

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");
      await fetch("http://localhost:3000/logout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
    } catch (error) {
      console.error("Erreur logout :", error);
    } finally {
      localStorage.removeItem("token");
      setIsProfileOpen(false);
      navigate("/login");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-900 via-blue-800 to-gray-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <a href={target} onClick={handleClick}>
            <motion.div
              whileHover={{ scale: 1.07 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-2xl">
                <img src={Logo} alt="Logo Git Your Job" />
              </div>
        
              <span className="text-xl font-bold text-white">
                Git Your Job
              </span>
            </motion.div>
          </a>

          {/* Navigation desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <motion.button
              onClick={() => onNavigate?.('hero')}
              whileHover={{ y: -3 }}
              className="text-white border-b-2 border-white pb-1 font-medium"
              aria-label='Bouton accueil'
            >
              Accueil
            </motion.button>
            <motion.button
              onClick={() => onNavigate?.('comment-ca-marche')}
              whileHover={{ y: -2 }}
              className="text-gray-200 hover:text-white font-medium transition"
              aria-label='Bouton how it work ?'
            >
              Comment ça marche
            </motion.button>
            <motion.button
              onClick={() => onNavigate?.('offres')}
              whileHover={{ y: -4 }}
              className="text-gray-200 hover:text-white font-medium transition"
              aria-label='Bouton offres'
            >
              Offres
            </motion.button>
            <motion.button
              onClick={() => onNavigate?.('pourquoi-nous')}
              whileHover={{ y: -2.5 }}
              className="text-gray-200 hover:text-white font-medium transition"
              aria-label='Bouton why us ?'
            >
              Pourquoi nous
            </motion.button>
          </nav>

          {/* Profil + langue */}
          <div className="hidden md:flex items-center gap-4 ">
            {/* Dropdown profil */}
            <div className="relative">
              <motion.button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 text-gray-200 hover:text-white transition"
                aria-label='Bouton menu burger'
              >
                {isProfileOpen ? <RxCross1 /> : <RxHamburgerMenu />}
              </motion.button>
              <AnimatePresence>
                {isProfileOpen && (
                  <ProfileDropdown
                    isOpen={isProfileOpen}
                    onClose={() => setIsProfileOpen(false)}
                    onNavigate={(page) => {
                      navigate(`/${page}`);
                      setIsProfileOpen(false);
                    }}
                    onLogout={handleLogout}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bouton mobile */}
          <motion.button
            whileTap={{ scale: 0.93 }}
            onClick={onToggleMenu}
            className="md:hidden p-2 text-white hover:text-blue-300 text-xl"
            aria-label='Bouton menu burger mobile'
          >
            {isMenuOpen ? <RxCross1 /> : <RxHamburgerMenu />}
          </motion.button>
        </div>

        {/* Menu mobile */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden py-4 border-t border-blue-700"
          >
            <button
              onClick={() => {
                onNavigate?.('hero');
                onToggleMenu?.(false);
              }}
              className="block py-2 text-white font-medium w-full text-left"
              aria-label='Bouton accueil'
            >
              Accueil
            </button>
            <button
              onClick={() => {
                onNavigate?.('comment-ca-marche');
                onToggleMenu?.(false);
              }}
              className="block py-2 text-gray-200 hover:text-white w-full text-left"
              aria-label='Bouton how it work ?'
            >
              Comment ça marche
            </button>
            <button
              onClick={() => {
                onNavigate?.('offres');
                onToggleMenu?.(false);
              }}
              className="block py-2 text-gray-200 hover:text-white w-full text-left"
              aria-label='Bouton offres'
            >
              Offres
            </button>
            <button
              onClick={() => {
                onNavigate?.('pourquoi-nous');
                onToggleMenu?.(false);
              }}
              className="block py-2 text-gray-200 hover:text-white w-full text-left"
              aria-label='Bouton why us ?'
            >
              Pourquoi nous
            </button>
            <button
              onClick={() => navigate("/login")}
              className="block py-2 text-blue-300 font-medium text-left"
              aria-label='Bouton login'
            >
              Se connecter
            </button>
            <button
              onClick={() => navigate("/register")}
              className="block py-2 text-blue-300 font-medium text-left"
              aria-label='Bouton register'
            >
              S'inscrire
            </button>
          </motion.div>
        )}
      </div>
    </header>
  );
}