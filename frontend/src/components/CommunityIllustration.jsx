import { motion } from 'framer-motion';

export default function CommunityIllustration() {
  return (
    <div className="relative flex items-center justify-center h-[500px]">
      
      {/* Cercle principal */}
      <motion.div 
        animate={{ scale: [1, 1.02, 1] }} 
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="w-96 h-96 bg-gradient-to-br from-blue-600/40 via-purple-600/40 to-pink-600/40 backdrop-blur-xl rounded-full border border-white/20 flex items-center justify-center relative"
      >
        {/* Groupe de profils écrits en dur */}
        <div className="flex -space-x-3 z-10 mb-6">
          
          {/* Profil 1 */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 95 }}
            className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full border-2 border-white/40 flex items-center justify-center shadow-lg"
          >
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </motion.div>

          {/* Profil 2 */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.35, type: "spring", stiffness: 110 }}
            className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full border-2 border-white/40 flex items-center justify-center shadow-lg"
          >
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </motion.div>

          {/* Profil 3 j'ai retiré le type spring ici pour varier */}
          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.4 }}
            className="w-20 h-20 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full border-2 border-white/40 flex items-center justify-center shadow-lg"
          >
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </motion.div>

        </div>

        {/* Texte centré, animations séparées pour titre et sous-titre */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-20 mt-[8rem]">
          <motion.h3 
            initial={{ opacity: 0, y: 25 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.6 }}
            className="text-2xl font-bold text-white drop-shadow-lg mb-1"
          >
            Rejoins la communauté
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 35 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.85 }}
            className="text-gray-300 text-sm font-medium drop-shadow"
          >
            +2,000 membres
          </motion.p>
        </div>
      </motion.div>

      {/* Points décoratifs écrits en dur avec des delays irréguliers */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.3, delay: 0.2, repeat: Infinity }}
        className="absolute top-20 left-10 w-3 h-3 rounded-full bg-blue-400"
      />
      <motion.div
        animate={{ scale: [1, 1.7, 1], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.8, delay: 0.9, repeat: Infinity }}
        className="absolute bottom-32 right-16 w-3 h-3 rounded-full bg-pink-400"
      />
      <div className="absolute top-1/2 left-4 w-3 h-3 rounded-full bg-purple-400" />
      
      {/* Badge Nouveau membre */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        whileHover={{ scale: 1.06 }}
        className="absolute top-16 right-12 bg-white/10 backdrop-blur-lg px-4 py-2.5 rounded-xl border border-white/20 flex items-center gap-2 shadow-xl cursor-default"
      >
        <motion.div 
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
        >
          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
        <span className="text-white text-sm font-medium whitespace-nowrap">Nouveau membre</span>
      </motion.div>

      {/* Badge "Tu es invité !" */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.25 }}
        whileHover={{ scale: 1.04 }}
        className="absolute top-1/2 -right-4 bg-white/10 backdrop-blur-lg px-4 py-2.5 rounded-xl border border-white/20 flex items-center gap-2 shadow-xl cursor-default"
      >
        <motion.div 
          animate={{ y: [0, -9, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-6 bg-green-400/20 rounded-full flex items-center justify-center"
        >
          <svg className="w-3 h-3 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
        </motion.div>
        <span className="text-white text-sm font-medium whitespace-nowrap">Tu es invité !</span>
      </motion.div>

      {/* Badge +150 cette semaine */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-20 left-8 bg-white/10 backdrop-blur-lg px-4 py-2.5 rounded-xl border border-white/20 flex items-center gap-2 shadow-xl cursor-default"
      >
        <motion.div 
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-6 bg-blue-500/20 rounded-full flex items-center justify-center"
        >
          <svg className="w-3 h-3 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </motion.div>
        <span className="text-white text-sm font-medium whitespace-nowrap">+150 cette semaine</span>
      </motion.div>

    </div>
  );
}
