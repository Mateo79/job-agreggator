import { motion } from 'framer-motion';

const types = ['Tous', 'CDI', 'CDD', 'Stage', 'Freelance'];
const locations = ['Toutes', 'Paris', 'Lyon', 'Bordeaux', 'Remote'];

export default function OffersFilterSection({ filters, setFilters }) {
  const update = (key, val) => setFilters(prev => ({ ...prev, [key]: val }));

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6 bg-white/80 backdrop-blur-xl p-6 rounded-2xl border border-white/50 shadow-lg shadow-gray-200/50 h-fit sticky top-24"
    >
      <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
        Filtres
      </h3>
      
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
          {types.map(type => {
            const isActive = (type === 'Tous' && filters.type === 'all') || filters.type === type;
            return (
              <motion.button
                key={type}
                whileTap={{ scale: 0.95 }}
                onClick={() => update('type', type === 'Tous' ? 'all' : type)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-gray-50 text-gray-600 border border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                {type}
              </motion.button>
            )
          })}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Localisation</label>
        <select
          value={filters.location}
          onChange={(e) => update('location', e.target.value)}
          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none appearance-none cursor-pointer"
        >
          {locations.map(loc => <option key={loc} value={loc === 'Toutes' ? 'all' : loc}>{loc}</option>)}
        </select>
      </div>

      <button
        onClick={() => setFilters({ search: '', type: 'all', location: 'all' })}
        className="w-full py-2 text-sm text-gray-500 hover:text-red-500 transition flex items-center justify-center gap-1"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
        Réinitialiser
      </button>
    </motion.div>
  );
}