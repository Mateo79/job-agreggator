import { motion } from 'framer-motion';

const circleVariants = {
  initial: { scale: 0, opacity: 0 },
  animate: (i) => ({ 
    scale: 1, 
    opacity: 1, 
    transition: { delay: i * 0.15, type: "spring", stiffness: 100 }
  })
};

const badgeVariants = {
  initial: { opacity: 0, y: 20 },
  animate: (i) => ({ 
    opacity: 1, 
    y: 0, 
    transition: { delay: 0.8 + i * 0.2 }
  }),
  float: { 
    y: [0, -8, 0], 
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
  }
};

const dotVariants = {
  animate: (i) => ({
    scale: [1, 1.6, 1],
    opacity: [0.4, 1, 0.4],
    transition: { duration: 2.5, delay: i * 0.6, repeat: Infinity }
  })
};

export default function CommunityIllustration() {
  const badges = [
    { 
      text: 'Nouveau membre', 
      icon: (
        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      ),
      iconBg: 'bg-green-500',
      position: 'top-16 right-12'
    },
    { 
      text: 'Tu es invité !', 
      icon: (
        <svg className="w-3 h-3 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      ),
      iconBg: 'bg-green-400/20',
      position: 'top-1/2 -right-4'
    },
    { 
      text: '+150 cette semaine', 
      icon: (
        <svg className="w-3 h-3 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      iconBg: 'bg-blue-500/20',
      position: 'bottom-20 left-8'
    }
  ];

  const profileGradients = [
    'from-blue-400 to-blue-600',
    'from-purple-400 to-purple-600', 
    'from-pink-400 to-pink-600'
  ];

  const dotPositions = [
    'top-20 left-10',
    'bottom-32 right-16',
    'top-1/2 left-4'
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.85 }} 
      animate={{ opacity: 1, scale: 1 }} 
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative flex items-center justify-center h-[500px]"
    >
      {/* Cercle principal */}
      <motion.div 
        animate={{ scale: [1, 1.02, 1] }} 
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="w-96 h-96 bg-gradient-to-br from-blue-600/40 via-purple-600/40 to-pink-600/40 backdrop-blur-xl rounded-full border border-white/20 flex items-center justify-center relative"
      >
        {/* Cercles de profils */}
        <div className="flex -space-x-3 z-10 mb-6">
          {profileGradients.map((gradient, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={circleVariants}
              initial="initial"
              animate="animate"
              className={`w-20 h-20 bg-gradient-to-br ${gradient} rounded-full border-2 border-white/40 flex items-center justify-center shadow-lg`}
            >
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </motion.div>
          ))}
        </div>

        {/* Texte centré */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-20 mt-[8rem]">
          <motion.h3 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.6 }}
            className="text-2xl font-bold text-white drop-shadow-lg mb-1"
          >
            Rejoins la communauté
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.8 }}
            className="text-gray-300 text-sm font-medium drop-shadow"
          >
            +2,000 membres
          </motion.p>
        </div>
      </motion.div>

      {/* Points décoratifs */}
      {dotPositions.map((pos, i) => (
        <motion.div
          key={`dot-${i}`}
          custom={i}
          variants={dotVariants}
          animate="animate"
          className={`absolute ${pos} w-3 h-3 rounded-full ${
            i === 0 ? 'bg-blue-400' : i === 1 ? 'bg-pink-400' : 'bg-purple-400'
          }`}
        />
      ))}

      {/* ️Badges flottants */}
      {badges.map((badge, i) => (
        <motion.div
          key={badge.text}
          custom={i}
          variants={badgeVariants}
          initial="initial"
          animate="animate"
          whileHover={{ scale: 1.05 }}
          className={`absolute ${badge.position} bg-white/10 backdrop-blur-lg px-4 py-2.5 rounded-xl border border-white/20 flex items-center gap-2 shadow-xl cursor-default`}
        >
          <motion.div 
            animate="float" 
            className={`w-6 h-6 ${badge.iconBg} rounded-full flex items-center justify-center`}
          >
            {badge.icon}
          </motion.div>
          <span className="text-white text-sm font-medium whitespace-nowrap">
            {badge.text}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}
