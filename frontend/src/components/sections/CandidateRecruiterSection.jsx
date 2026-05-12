import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';
import { GiCharacter } from "react-icons/gi";
import { PiBuildingApartmentLight } from "react-icons/pi";

export default function CandidateRecruiterSection() {
  return (
    <SectionWrapper id="candidate-recruiter" bgClass="bg-white">
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Carte Candidat */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          whileHover={{ y: -5 }} 
          className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white text-xl">
              <GiCharacter size = {30}/>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Tu es candidat ?</h3>
          </div>
          <p className="text-gray-600 mb-6">
            Crée ton profil et trouve l'opportunité qui correspond à tes compétences.
          </p>
          <motion.a 
            href="/login" 
            whileHover={{ scale: 1.02 }} 
            whileTap={{ scale: 0.98 }} 
            className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition"
          >
            Voir les offres
          </motion.a>
        </motion.div>

        {/* Carte Recruteur */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.15 }}
          whileHover={{ y: -5 }} 
          className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white text-xl">
              <PiBuildingApartmentLight size = {30}/>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Tu es recruteur ?</h3>
          </div>
          <p className="text-gray-600 mb-6">
            Publie tes offres et trouve les meilleurs talents rapidement.
          </p>
          <motion.a 
            href="/login" 
            whileHover={{ scale: 1.02 }} 
            whileTap={{ scale: 0.98 }} 
            className="inline-block px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition"
          >
            Publier une offre
          </motion.a>
        </motion.div>

      </div>
    </SectionWrapper>
  );
}
