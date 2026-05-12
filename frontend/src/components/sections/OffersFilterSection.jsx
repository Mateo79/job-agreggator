import { motion } from 'framer-motion';
import { HiOutlineFilter } from "react-icons/hi";
import { LuRotateCcw } from "react-icons/lu";
import { useState } from 'react';

export default function OffersFilterSection({ filters, setFilters, setCurrentPage }) {
  
  
  const update = (key, val) => {
    setFilters(prev => ({ ...prev, [key]: val }));
    setCurrentPage(1);
  };
  const [rotating, setRotating] = useState(false);
  return (
    
    <div className="space-y-6 bg-white/80 backdrop-blur-xl p-6 rounded-2xl border border-white/50 shadow-lg shadow-gray-200/50 h-fit sticky top-24">
      
      {/* TITRE */}
      <motion.h3
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="font-bold text-gray-900 text-lg flex items-center gap-2"
      >
        <HiOutlineFilter />
        Filtres
      </motion.h3>

      {/* SEARCH */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Rechercher
        </label>

        <div className="relative">
          <svg className="absolute left-3 top-3 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>

          <input
            type="text"
            placeholder="Poste, entreprise..."
            value={filters.search}
            onChange={(e) => update('search', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          />
        </div>
      </div>

      {/* CONTRAT */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Contrat
        </label>

        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Tous', value: 'all' },
            { label: 'CDI', value: '["permanent"]' },
            { label: 'CDD', value: '["fixedTerm"]' },
            { label: 'Stage', value: '["internship"]' },
            { label: 'Freelance', value: '["freelance"]' },
          ].map((type) => (
            <motion.button
              key={type.value}
              whileTap={{ scale: 0.96 }}
              onClick={() => update('type', type.value)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                filters.type === type.value
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-gray-50 text-gray-600 border border-gray-200 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              {type.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* LOCALISATION */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Localisation
        </label>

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

      {/* RESET */}
      <motion.button
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.04 }}
        onClick={() => {
          setFilters({ search: '', type: 'all', location: 'all' });
          setCurrentPage(1);
          setRotating(!rotating);
        }}
        className="w-full py-2 text-sm text-gray-500 hover:text-red-500 transition flex items-center justify-center gap-1"
      >
        <motion.div
          animate={{ rotate: rotating ? 360 : 0 }}
          transition={{ duration: 0.5 }}
        >
          <LuRotateCcw size={14} />
        </motion.div>
        Réinitialiser
      </motion.button>
    </div>
  );
}