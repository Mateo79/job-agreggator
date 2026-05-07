import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { JOBS } from '../../data/landingPage';

export default function OffersGridSection({ filters }) {
  const filteredJobs = JOBS.filter(job => {
    const matchSearch = filters.search === '' || 
      job.title.toLowerCase().includes(filters.search.toLowerCase()) || 
      job.company.toLowerCase().includes(filters.search.toLowerCase());
    const matchType = filters.type === 'all' || job.type === filters.type;
    const matchLoc = filters.location === 'all' || job.location.toLowerCase().includes(filters.location.toLowerCase());
    return matchSearch && matchType && matchLoc;
  });

  return (
    <motion.div layout className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
      <AnimatePresence mode="popLayout">
        {filteredJobs.length > 0 ? filteredJobs.map(job => (
          <motion.div
            key={job.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <Link to={`/job/${job.id}`}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-lg hover:shadow-blue-100/50 h-full flex flex-col justify-between transition-all duration-300 group relative overflow-hidden"
              >
                {/* Ligne gradient au hover */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 bg-${job.color}-50 rounded-xl flex items-center justify-center text-${job.color}-600 font-bold text-lg shadow-sm`}>
                      {job.logo}
                    </div>
                    <span className={`px-2.5 py-1 bg-${job.color}-50 text-${job.color}-700 text-xs rounded-full font-semibold border border-${job.color}-100`}>
                      {job.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors truncate">{job.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                    {job.company}
                  </p>
                </div>
                
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                    {job.location.split(',')[0]}
                  </div>
                  <span className="text-blue-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Voir l'offre 
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </span>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        )) : (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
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
    </motion.div>
  );
}