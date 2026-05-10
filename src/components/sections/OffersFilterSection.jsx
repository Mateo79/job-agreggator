import { motion } from 'framer-motion';

export default function OffersFilterSection({ filters, setFilters }) {
  // Fonction utilitaire pour mettre à jour un filtre sans écraser les autres
  const update = (key, val) => setFilters(prev => ({ ...prev, [key]: val }));

  return (
    // Sidebar statique, pas besoin d'animer tout le bloc à chaque changement de filtre
    <div className="space-y-6 bg-white/80 backdrop-blur-xl p-6 rounded-2xl border border-white/50 shadow-lg shadow-gray-200/50 h-fit sticky top-24">
      
      <motion.h3 
        initial={{ opacity: 0, y: 25 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.4 }} 
        className="font-bold text-gray-900 text-lg flex items-center gap-2"
      >
        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
        Filtres
      </motion.h3>
      
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Rechercher</label>
        <div className="relative">
          <svg className="absolute left-3 top-3 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input
            type="text"
            placeholder="Poste, entreprise..."
            value={filters.search}
            onChange={(e) => update('search', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Contrat</label>
        <div className="flex flex-wrap gap-2">
          {/* Boutons écrits en dur */}
          <motion.button whileTap={{ scale: 0.96 }} onClick={() => update('type', 'all')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filters.type === 'all' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' : 'bg-gray-50 text-gray-600 border border-gray-200 hover:border-blue-300 hover:bg-blue-50'}`}>Tous</motion.button>
          
          <motion.button whileTap={{ scale: 0.94 }} onClick={() => update('type', 'CDI')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filters.type === 'CDI' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' : 'bg-gray-50 text-gray-600 border border-gray-200 hover:border-blue-300 hover:bg-blue-50'}`}>CDI</motion.button>
          
          <motion.button whileTap={{ scale: 0.98 }} onClick={() => update('type', 'CDD')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filters.type === 'CDD' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' : 'bg-gray-50 text-gray-600 border border-gray-200 hover:border-blue-300 hover:bg-blue-50'}`}>CDD</motion.button>
          
          <motion.button whileTap={{ scale: 0.95 }} onClick={() => update('type', 'Stage')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filters.type === 'Stage' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' : 'bg-gray-50 text-gray-600 border border-gray-200 hover:border-blue-300 hover:bg-blue-50'}`}>Stage</motion.button>
          
          {/* J'ai enlevé le whileTap ici, ça commençait à faire beaucoup */}
          <motion.button onClick={() => update('type', 'Freelance')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filters.type === 'Freelance' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' : 'bg-gray-50 text-gray-600 border border-gray-200 hover:border-blue-300 hover:bg-blue-50'}`}>Freelance</motion.button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Localisation</label>
        <select
          value={filters.location}
          onChange={(e) => update('location', e.target.value)}
          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none appearance-none cursor-pointer"
        >
          <option value="all">Toutes</option>
          <option value="Paris">Paris</option>
          <option value="Lyon">Lyon</option>
          <option value="Bordeaux">Bordeaux</option>
          <option value="Remote">Remote</option>
        </select>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        whileHover={{ scale: 1.04 }}
        onClick={() => setFilters({ search: '', type: 'all', location: 'all' })}
        className="w-full py-2 text-sm text-gray-500 hover:text-red-500 transition flex items-center justify-center gap-1"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
        Réinitialiser
      </motion.button>
    </div>
  );
}
