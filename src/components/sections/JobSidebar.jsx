import { motion } from 'framer-motion';

export default function JobSidebar() {
  return (
    <aside className="space-y-6">
      
      {/* Bouton Postuler: x: 25 et delay 0.15, ça arrive vite mais pas trop sec */}
      <motion.div
        initial={{ opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="sticky top-24"
      >
        <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold rounded-2xl shadow-lg shadow-blue-600/30 transition transform hover:-translate-y-1 hover:scale-[1.05] active:scale-[0.97]">
          Postuler maintenant
        </button>
        <p className="text-center text-xs text-gray-400 mt-3">Réponse garantie sous 5 jours</p>
      </motion.div>

      {/* Carte Entreprise: délai plus long (0.4) et x un peu différent pour casser la symétrie */}
      <motion.div
        initial={{ opacity: 0, x: 35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
      >
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">À propos de l'entreprise</h3>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold">TC</div>
          <div>
            <p className="font-bold text-gray-900">TechCorp Solutions</p>
            <p className="text-xs text-gray-500">Tech / SaaS</p>
          </div>
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between py-2 border-b border-gray-50"><span className="text-gray-500">Employés</span><span className="font-medium text-gray-900">50-200</span></div>
          <div className="flex justify-between py-2 border-b border-gray-50"><span className="text-gray-500">Note</span><span className="font-medium text-yellow-500">★ 4.8</span></div>
          <div className="flex justify-between py-2"><span className="text-gray-500">Secteur</span><span className="font-medium text-gray-900">Informatique</span></div>
        </div>
      </motion.div>

    </aside>
  );
}
