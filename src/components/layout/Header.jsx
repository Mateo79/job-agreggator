import { motion } from 'framer-motion';
import { NAV_LINKS } from '../../data/landingPage';

export default function Header({ isMenuOpen, onToggleMenu, onNavigate }) {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-900 via-blue-800 to-gray-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div whileHover={{scale:1.05}} className="flex items-center gap-2 cursor-pointer" onClick={()=>onNavigate?.('hero')}>
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
            <span className="text-xl font-bold text-white">Git Your Job</span>
          </motion.div>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link=>(<motion.button key={link.label} onClick={()=>onNavigate?.(link.section)} whileHover={{y:-2}} className={`font-medium transition ${link.active?'text-white border-b-2 border-white pb-1':'text-gray-200 hover:text-white'}`}>{link.label}</motion.button>))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <select className="bg-transparent text-gray-200 border-none cursor-pointer hover:text-white focus:outline-none"><option value="fr">Français</option><option value="en">English</option></select>
            <motion.a href="/login" whileHover={{x:3}} className="text-gray-200 hover:text-white font-medium transition flex items-center gap-1"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>Connexion</motion.a>
          </div>

          <motion.button whileTap={{scale:0.9}} onClick={onToggleMenu} className="md:hidden p-2 text-white hover:text-blue-300"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg></motion.button>
        </div>

        {isMenuOpen && (<motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} className="md:hidden py-4 border-t border-blue-700">{NAV_LINKS.map(link=>(<button key={link.label} onClick={()=>{onNavigate?.(link.section);onToggleMenu?.(false);}} className="block py-2 text-gray-200 hover:text-white w-full text-left">{link.label}</button>))}<a href="/login" className="block py-2 text-blue-300 font-medium">Se connecter</a><a href="/register" className="block py-2 text-blue-300 font-medium">S'inscrire</a></motion.div>)}
      </div>
    </header>
  );
}
