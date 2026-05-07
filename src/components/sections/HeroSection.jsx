import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, hoverScale } from '../../utils/animations';
import SectionWrapper from '../ui/SectionWrapper';

export default function HeroSection({ onNavigate }) {
  return (
    <SectionWrapper id="hero" bgClass="bg-gradient-to-br from-blue-50 via-white to-blue-50" className="relative py-20 lg:py-32 overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
          <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Trouve ton stage<br />ou ton emploi <span className="text-blue-600">facilement</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-lg text-gray-600 mb-8">Postule à des offres adaptées à ton profil en quelques clics</motion.p>
          
          <motion.div variants={fadeInUp} className="bg-white p-2 rounded-xl shadow-lg border border-gray-200 mb-6">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-400 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <input type="text" placeholder="Rechercher une offre, un poste, une entreprise..." className="flex-1 px-3 py-2 outline-none text-gray-700" />
            </div>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
            <motion.button onClick={() => onNavigate?.('offres')} {...hoverScale} className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition shadow-lg text-center">Voir les offres</motion.button>
            <motion.a href="/register" {...hoverScale} className="px-8 py-3 bg-white hover:bg-gray-50 text-blue-600 font-semibold rounded-xl border-2 border-blue-600 transition text-center">Créer un compte</motion.a>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="hidden lg:block">
          <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-200">
            {[1,2,3].map(i => (
              <motion.div key={i} initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:0.3+i*0.1}}
                className={`flex items-center gap-3 p-3 ${i===1?'bg-blue-50':'bg-gray-50'} rounded-lg mb-3 last:mb-0`}>
                <div className={`w-10 h-10 ${i===1?'bg-blue-600':'bg-gray-400'} rounded-full flex items-center justify-center`}>
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                </div>
                <div className="flex-1"><div className="h-2 bg-gray-300 rounded w-3/4 mb-2"></div><div className="h-2 bg-gray-200 rounded w-1/2"></div></div>
                {i===1 && <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center"><svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg></div>}
              </motion.div>
            ))}
          </div>
          <motion.div animate={{rotate:[0,10,-10,0]}} transition={{duration:4,repeat:Infinity}} className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
