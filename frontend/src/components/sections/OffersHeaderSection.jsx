import { motion } from 'framer-motion';
import { FaFireAlt } from "react-icons/fa";

export default function OffersHeaderSection() {
  return (
    // Conteneur statique: j'anime les éléments un par un pour éviter le flash du variants
    <div className="relative mb-8">
      {/* Décorations floues laissées en dur, c'est juste du style CSS */}
      <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-purple-200/20 rounded-full blur-3xl -z-10"></div>
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          {/* Badge avec entrée rapide */}
          <motion.span
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            whileHover={{ scale: 1.04 }}
            className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full mb-3 cursor-default"
          >
            <div className="flex items-center gap-1">
              <FaFireAlt color="red" />
              <span>+120 nouvelles cette semaine</span>
            </div>
          </motion.span>

          {/* Titre: arrive juste après, y: un peu plus grand (35) */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight"
          >
            Toutes les <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">opportunités</span>
          </motion.h1>

          {/* Sous-titre */}
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="text-gray-500 mt-3 max-w-xl text-lg"
          >
            Explorez des offres transparentes avec salaires, processus et délais garantis.
          </motion.p>
        </div>

        {/* Indicateur temps réel */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.65 }}
          className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100"
        >
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-gray-700">Mise à jour en temps réel</span>
        </motion.div>
      </div>
    </div>
  );
}
