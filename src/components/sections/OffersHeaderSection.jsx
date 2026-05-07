import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';

export default function OffersHeaderSection() {
  return (
    <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="relative mb-8">
      {/* Décorations floues */}
      <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-purple-200/20 rounded-full blur-3xl -z-10"></div>
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full mb-3">🔥 +120 nouvelles cette semaine</span>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Toutes les <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">opportunités</span>
          </h1>
          <p className="text-gray-500 mt-3 max-w-xl text-lg">
            Explorez des offres transparentes avec salaires, processus et délais garantis.
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-gray-700">Mise à jour en temps réel</span>
        </div>
      </div>
    </motion.div>
  );
}