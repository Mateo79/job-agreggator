import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';

export default function HeroSection({ onNavigate }) {
  return (
    <SectionWrapper id="hero" bgClass="bg-gradient-to-br from-blue-50 via-white to-blue-50" className="relative py-20 lg:py-32 overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-12 items-center">

        {/* Animation de chaques blocks de la colone texte */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
          >
            Trouve ton stage<br />ou ton emploi <span className="text-blue-600">facilement</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-lg text-gray-600 mb-8"
          >
            Postule à des offres adaptées à ton profil en quelques clics
          </motion.p>

          {/* Barre de recherche */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="bg-white p-2 rounded-xl shadow-lg border border-gray-200 mb-6"
          >
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-400 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <input type="text" placeholder="Rechercher une offre, un poste, une entreprise..." className="flex-1 px-3 py-2 outline-none text-gray-700" />
            </div>
          </motion.div>

          {/* Animations du boutton d'action */}
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              onClick={() => onNavigate?.('offres')}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition shadow-lg text-center"
            >
              Voir les offres
            </motion.button>

            <motion.a
              href="/register"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.04 }}
              className="px-8 py-3 bg-white hover:bg-gray-50 text-blue-600 font-semibold rounded-xl border-2 border-blue-600 transition text-center"
            >
              Créer un compte
            </motion.a>
          </div>
        </div>

        {/* Colone illustration et invisible dans la version mobile */}
        <motion.div
          initial={{ opacity: 0, x: 45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="hidden lg:block"
        >
          <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-200">

            {/* Profil 1 */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg mb-3"
            >
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </div>
              <div className="flex-1"><div className="h-2 bg-gray-300 rounded w-3/4 mb-2"></div><div className="h-2 bg-gray-200 rounded w-1/2"></div></div>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center"><svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg></div>
            </motion.div>

            {/* Profil 2 */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg mb-3"
            >
              <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </div>
              <div className="flex-1"><div className="h-2 bg-gray-300 rounded w-3/4 mb-2"></div><div className="h-2 bg-gray-200 rounded w-1/2"></div></div>
            </motion.div>

            {/* Profil 3 */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.95 }}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
            >
              <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </div>
              <div className="flex-1"><div className="h-2 bg-gray-300 rounded w-3/4 mb-2"></div><div className="h-2 bg-gray-200 rounded w-1/2"></div></div>
            </motion.div>
          </div>

          {/* Icône flottante en haut à droite */}
          <motion.div
            animate={{ rotate: [0, 8, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
            className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl"
          >
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
