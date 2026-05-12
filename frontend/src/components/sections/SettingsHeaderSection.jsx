import { motion } from 'framer-motion';
import { TbArrowBackUp } from "react-icons/tb";

export default function SettingsHeaderSection({ onBack }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      {/* Bouton retour */}
      <motion.button
        onClick={onBack}
        whileHover={{ x: -3 }}
        whileTap={{ scale: 0.98 }}
        className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition font-medium mb-4 text-xl"
      >
        <TbArrowBackUp size= {30}/>
        Retour au profil
      </motion.button>
      
      <h1 className="text-3xl font-bold text-gray-900">Paramètres du profil</h1>
      <p className="text-gray-500 mt-2">Gère ta présentation, tes préférences et la visibilité de tes informations.</p>
    </motion.div>
  );
}
