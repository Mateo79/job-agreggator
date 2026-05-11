import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { JOBS } from '../../data/landingPage';

export default function OffersGridSection({ filters }) {
  // Garde les IDs des offres filtrées pour afficher les cartes en dur
  const filteredIds = JOBS.filter(job => {
    const matchSearch = filters.search === '' || 
      job.title.toLowerCase().includes(filters.search.toLowerCase()) || 
      job.company.toLowerCase().includes(filters.search.toLowerCase());
    const matchType = filters.type === 'all' || job.type === filters.type;
    const matchLoc = filters.location === 'all' || job.location.toLowerCase().includes(filters.location.toLowerCase());
    return matchSearch && matchType && matchLoc;
  }).map(j => j.id);

  return (
    // Grille statique: j'anime chaque carte individuellement, pas le conteneur
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
      <AnimatePresence mode="popLayout">
        
        {/* Carte 1: Airbnb */}
        {filteredIds.includes(1) && (
          <motion.div key={1} initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.1 }} whileHover={{ y: -5, scale: 1.04 }}>
            <Link to="/job/1">
              <div className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-lg hover:shadow-blue-100/50 h-full flex flex-col justify-between transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center text-red-600 font-bold text-lg shadow-sm">AIR</div>
                    <span className="px-2.5 py-1 bg-red-50 text-red-700 text-xs rounded-full font-semibold border border-red-100">Full-time</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors truncate">Développeur Fullstack</h3>
                  <p className="text-gray-500 text-sm mb-4 flex items-center gap-1.5"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>Airbnb</p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>Paris, France</div>
                  <span className="text-blue-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Voir l'offre <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></span>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Carte 2: Amazon */}
        {filteredIds.includes(2) && (
          <motion.div key={2} initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ delay: 0.25 }} whileHover={{ scale: 1.03 }}>
            <Link to="/job/2">
              <div className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-lg hover:shadow-blue-100/50 h-full flex flex-col justify-between transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center text-orange-700 font-bold text-lg shadow-sm">AMZ</div>
                    <span className="px-2.5 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">CDI</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors truncate">Data Scientist</h3>
                  <p className="text-gray-500 text-sm mb-4 flex items-center gap-1.5"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>Amazon</p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>Luxembourg, Luxembourg</div>
                  <span className="text-blue-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Voir l'offre <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></span>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Carte 3: Spotify */}
        {filteredIds.includes(3) && (
          <motion.div key={3} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.45 }} whileHover={{ y: -7 }}>
            <Link to="/job/3">
              <div className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-lg hover:shadow-blue-100/50 h-full flex flex-col justify-between transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-green-600 font-bold text-lg shadow-sm">SPT</div>
                    <span className="px-2.5 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">CDI</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors truncate">Product Manager</h3>
                  <p className="text-gray-500 text-sm mb-4 flex items-center gap-1.5"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>Spotify</p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>Paris, France</div>
                  <span className="text-blue-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Voir l'offre <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></span>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Carte 4: Microsoft */}
        {filteredIds.includes(4) && (
          <motion.div key={4} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ delay: 0.7 }} whileHover={{ scale: 1.05 }}>
            <Link to="/job/4">
              <div className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-lg hover:shadow-blue-100/50 h-full flex flex-col justify-between transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-bold text-lg shadow-sm">MSF</div>
                    <span className="px-2.5 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">CDI</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors truncate">Ingénieur Logiciel</h3>
                  <p className="text-gray-500 text-sm mb-4 flex items-center gap-1.5"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>Microsoft</p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>Lille, France</div>
                  <span className="text-blue-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Voir l'offre <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></span>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Carte 5: IBM */}
        {filteredIds.includes(5) && (
          <motion.div key={5} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.95 }} whileHover={{ y: -6 }}>
            <Link to="/job/5">
              <div className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-lg hover:shadow-blue-100/50 h-full flex flex-col justify-between transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-800 font-bold text-lg shadow-sm">IBM</div>
                    <span className="px-2.5 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">Freelance</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors truncate">Business Analyst</h3>
                  <p className="text-gray-500 text-sm mb-4 flex items-center gap-1.5"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>IBM</p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>Marseil, France</div>
                  <span className="text-blue-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Voir l'offre <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></span>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Carte 6: Google */}
        {filteredIds.includes(6) && (
          <motion.div key={6} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 1.2 }}>
            <Link to="/job/6">
              <div className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-lg hover:shadow-blue-100/50 h-full flex flex-col justify-between transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center text-red-600 font-bold text-lg shadow-sm">GGL</div>
                    <span className="px-2.5 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">CDI</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors truncate">UX/UI Designer</h3>
                  <p className="text-gray-500 text-sm mb-4 flex items-center gap-1.5"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>Google</p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>Paris, France</div>
                  <span className="text-blue-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Voir l'offre <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></span>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* État vide */}
        {filteredIds.length === 0 && (
          <motion.div 
            key="empty"
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="col-span-full text-center py-20 bg-white/50 backdrop-blur-sm rounded-2xl border-2 border-dashed border-gray-300"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <p className="text-gray-500 text-lg font-medium">Aucune offre ne correspond</p>
            <p className="text-gray-400 text-sm mt-1">Essayez de modifier vos filtres</p>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
