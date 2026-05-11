import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';

export default function JobsSection() {
  return (
    <SectionWrapper id="offres" bgClass="bg-gray-50" className="py-20">
      {/* En-tête de section */}
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Offres récentes</h2>
        <motion.a 
          href="#" 
          whileHover={{ x: 3 }} 
          className="text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1"
        >
          Voir toutes les offres
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </motion.a>
      </div>

      {/* Grille des offres: conteneur statique, j'anime chaque carte individuellement */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Carte 1: Airbnb */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.15 }} 
          whileHover={{ y: -6, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }} 
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 cursor-pointer"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center"><span className="text-red-600 font-bold text-xs">AIR</span></div>
            <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">Full-time</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">Développeur Fullstack</h3>
          <p className="text-gray-600 text-sm mb-3">Airbnb</p>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            Paris, France
          </div>
          <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">Voir l'offre</button>
        </motion.div>

        {/* Carte 2: Amazon */}
        <motion.div 
          initial={{ opacity: 0, y: 35 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.35 }} 
          whileHover={{ scale: 1.04, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }} 
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 cursor-pointer"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center"><span className="text-orange-700 font-bold text-xs">AMZ</span></div>
            <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">CDI</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">Data Scientist</h3>
          <p className="text-gray-600 text-sm mb-3">Amazon</p>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            Luxembourg, Luxembourg
          </div>
          <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">Voir l'offre</button>
        </motion.div>

        {/* Carte 3: Spotify */}
        <motion.div 
          initial={{ opacity: 0, y: 28 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.6 }} 
          whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }} 
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 cursor-pointer"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center"><span className="text-green-600 font-bold text-xs">SPT</span></div>
            <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">CDI</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">Product Manager</h3>
          <p className="text-gray-600 text-sm mb-3">Spotify</p>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            Paris, France
          </div>
          <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">Voir l'offre</button>
        </motion.div>

        {/* Carte 4: Microsoft */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.85 }} 
          whileHover={{ scale: 1.03, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }} 
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 cursor-pointer"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center"><span className="text-blue-600 font-bold text-xs">MSF</span></div>
            <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">CDI</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">Ingénieur Logiciel</h3>
          <p className="text-gray-600 text-sm mb-3">Microsoft</p>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            Lille, France
          </div>
          <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">Voir l'offre</button>
        </motion.div>

        {/* Carte 5: IBM */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 1.1 }} 
          whileHover={{ y: -7, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }} 
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 cursor-pointer"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center"><span className="text-blue-800 font-bold text-xs">IBM</span></div>
            <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">Freelance</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">Business Analyst</h3>
          <p className="text-gray-600 text-sm mb-3">IBM</p>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            Marseil, France
          </div>
          <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">Voir l'offre</button>
        </motion.div>

        {/* Carte : Google */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 1.35 }} 
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 cursor-pointer"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center"><span className="text-red-600 font-bold text-xs">GGL</span></div>
            <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">CDI</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">UX/UI Designer</h3>
          <p className="text-gray-600 text-sm mb-3">Google</p>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            Paris, France
          </div>
          <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">Voir l'offre</button>
        </motion.div>

      </div>
    </SectionWrapper>
  );
}
