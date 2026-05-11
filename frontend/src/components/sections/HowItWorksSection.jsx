import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';

export default function HowItWorksSection() {
  return (
    <SectionWrapper id="comment-ca-marche" bgClass="bg-white" className="py-20">
      
      {/* Titre de section */}
      <motion.h2 
        initial={{ opacity: 0, y: 25 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true }} 
        className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-16"
      >
        Comment ça marche ?
      </motion.h2>

      {/* Grille des 3 étapes */}
      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Étape 1 */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.1 }} 
          whileHover={{ y: -6 }} 
          className="text-center p-6 cursor-default"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">1</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Crée ton profil</h3>
          <p className="text-gray-600 text-sm">Inscris-toi et complète ton profil en quelques minutes</p>
        </motion.div>

        {/* Étape 2 */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.25 }} 
          // Ajout d'un scale pour varier, mais pas sur les autres
          whileHover={{ y: -4, scale: 1.03 }} 
          className="text-center p-6 cursor-default"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">2</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Cherche une offre</h3>
          <p className="text-gray-600 text-sm">Parcourir les centaines d'offres qui te correspondent</p>
        </motion.div>

        {/* Étape 3 */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.45 }} 
          whileHover={{ y: -7 }} 
          className="text-center p-6 cursor-default"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">3</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Postule facilement</h3>
          <p className="text-gray-600 text-sm">Envoie ta candidature en un clic et suis son avancement</p>
        </motion.div>

      </div>
    </SectionWrapper>
  );
}
