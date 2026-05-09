import { useState } from 'react';
import { motion } from 'framer-motion';

export default function SettingsJobPrefsSection() {
  const [jobTypes, setJobTypes] = useState({
    cdi: false, cdd: false, stage: true, freelance: false, alternance: false
  });
  const toggle = (key) => setJobTypes(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Type d'opportunités</h3>
      <p className="text-sm text-gray-500 mb-4">Coche les types de contrats qui t'intéressent. Les offres correspondantes seront prioritaires.</p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {/* CDI avec un delay */}
        <motion.label
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition ${jobTypes.cdi ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-200 hover:border-blue-200'}`}
        >
          <input type="checkbox" checked={jobTypes.cdi} onChange={() => toggle('cdi')} className="w-4 h-4 text-blue-600 rounded" />
          <span className="text-sm text-gray-700">CDI</span>
        </motion.label>

        {/* CDD avec un delay différent */}
        <motion.label
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition ${jobTypes.cdd ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-200 hover:border-blue-200'}`}
        >
          <input type="checkbox" checked={jobTypes.cdd} onChange={() => toggle('cdd')} className="w-4 h-4 text-blue-600 rounded" />
          <span className="text-sm text-gray-700">CDD</span>
        </motion.label>

        {/* Stage (pour une potencielle recherche) */}
        <motion.label
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition ${jobTypes.stage ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-200 hover:border-blue-200'}`}
        >
          <input type="checkbox" checked={jobTypes.stage} onChange={() => toggle('stage')} className="w-4 h-4 text-blue-600 rounded" />
          <span className="text-sm text-gray-700">Stage</span>
        </motion.label>

        {/* Freelance, en variant le style pour marquer une différence */}
        <label
          className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition ${jobTypes.freelance ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-200 hover:border-blue-200'}`}
        >
          <input type="checkbox" checked={jobTypes.freelance} onChange={() => toggle('freelance')} className="w-4 h-4 text-blue-600 rounded" />
          <span className="text-sm text-gray-700">Freelance</span>
        </label>

        {/* Alternance */}
        <motion.label
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition ${jobTypes.alternance ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-200 hover:border-blue-200'}`}
        >
          <input type="checkbox" checked={jobTypes.alternance} onChange={() => toggle('alternance')} className="w-4 h-4 text-blue-600 rounded" />
          <span className="text-sm text-gray-700">Alternance</span>
        </motion.label>
      </div>
    </div>
  );
}
