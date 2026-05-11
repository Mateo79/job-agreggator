import { motion } from 'framer-motion';

export default function JobProcessSection() {
  return (
    // J'anime uniquement les étapes, le conteneur reste statique pour éviter les conflits de transform
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Processus de recrutement</h2>
      <div className="relative">
        {/* Ligne verticale de connexion */}
        <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gray-100"></div>
        
        <div className="space-y-6">
          
          {/* Étape 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ delay: 0.2 }} 
            whileHover={{ y: -3, scale: 1.05 }}
            className="flex items-center gap-4 relative z-10"
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 bg-blue-600 text-white">1</div>
            <div className="bg-gray-50 p-3 rounded-xl flex-1">
              <p className="font-semibold text-gray-900">Entretien RH</p>
              <p className="text-xs text-gray-500">30 min</p>
            </div>
          </motion.div>

          {/* Étape 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 35 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ delay: 0.45 }} 
            whileHover={{ scale: 1.04 }}
            className="flex items-center gap-4 relative z-10"
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 bg-white border-2 border-gray-200 text-gray-500">2</div>
            <div className="bg-gray-50 p-3 rounded-xl flex-1">
              <p className="font-semibold text-gray-900">Test Technique</p>
              <p className="text-xs text-gray-500">1h</p>
            </div>
          </motion.div>

          {/* Étape 3: un peu plus bas (20) pour casser la progression */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ delay: 0.75 }} 
            whileHover={{ x: 4 }}
            className="flex items-center gap-4 relative z-10"
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 bg-white border-2 border-gray-200 text-gray-500">3</div>
            <div className="bg-gray-50 p-3 rounded-xl flex-1">
              <p className="font-semibold text-gray-900">Entretien CTO</p>
              <p className="text-xs text-gray-500">45 min</p>
            </div>
          </motion.div>

          {/* Étape 4: pas de hover pour varier les interactions */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ delay: 1.1 }} 
            className="flex items-center gap-4 relative z-10"
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 bg-white border-2 border-gray-200 text-gray-500">4</div>
            <div className="bg-gray-50 p-3 rounded-xl flex-1">
              <p className="font-semibold text-gray-900">Offre</p>
              <p className="text-xs text-gray-500">Final</p>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
