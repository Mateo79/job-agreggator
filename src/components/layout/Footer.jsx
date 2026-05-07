import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-5 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center"><svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></div>
              <span className="text-xl font-bold text-white">JOB</span>
            </div>
            <p className="text-sm mb-4">La plateforme de recherche d'emploi transparente et respectueuse des candidats.</p>
            <div className="flex gap-4">{['linkedin','twitter','github'].map(social=>(<motion.a key={social} href="#" whileHover={{y:-3}} className="text-gray-400 hover:text-white transition"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg></motion.a>))}</div>
          </div>
          {['À propos','Légal','Contact'].map(col=>(<div key={col}><h4 className="text-white font-semibold mb-4">{col}</h4><ul className="space-y-2 text-sm">{['Lien 1','Lien 2','Lien 3'].map(link=>(<motion.li key={link} whileHover={{x:3}}><a href="#" className="hover:text-blue-400 transition">{link}</a></motion.li>))}</ul></div>))}
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-sm"><p>&copy; 2026 Git Your Job. Projet étudiant Epitech. Tous droits réservés.</p></div>
      </div>
    </footer>
  );
}
