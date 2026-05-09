import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function JobHeaderSection() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 25 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }} 
      className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
    >
      <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 transition font-medium mb-6 group">
        <div className="p-1 rounded-full bg-gray-100 group-hover:bg-blue-50 transition">
          <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        </div>
        Retour aux offres
      </Link>
      
      {/* Affichage du titre et du logo avec un délais */}
      <motion.div 
        initial={{ opacity: 0, y: 35 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true }} 
        transition={{ delay: 0.2 }} 
        className="flex flex-col sm:flex-row items-start gap-6"
      >
        <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 text-2xl font-bold shadow-inner">TC</div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Développeur Fullstack React</h1>
          <p className="text-lg text-blue-600 font-medium">TechCorp Solutions</p>
        </div>
      </motion.div>

      {/* Ajout d'un effet cascade pour les tags */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true }} 
        transition={{ delay: 0.45 }} 
        className="flex flex-wrap gap-3 mt-6"
      >
        <span className="px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold">💼 CDI</span>
        <span className="px-4 py-1.5 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">📍 Paris (Hybride)</span>
        <span className="px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-medium">💰 45k€ - 55k€</span>
      </motion.div>
    </motion.div>
  );
}
