import { useState } from 'react';
import { motion } from 'framer-motion';

export default function SettingsBioSection() {
  const [bio, setBio] = useState('');
  const MAX_CHARS = 1500;

  // Compteur de caractères restants
  const remaining = MAX_CHARS - bio.length;

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Ta présentation</h3>
      <p className="text-sm text-gray-500 mb-4">Dis-nous qui tu es en quelques mots. Ce texte sera visible sur ton profil public.</p>
      
      <motion.textarea
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        value={bio}
        onChange={(e) => setBio(e.target.value.slice(0, MAX_CHARS))}
        placeholder="Ex: Développeur React passionné par l'UX, je cherche un stage de 6 mois pour monter en compétence sur Next.js..."
        className="w-full h-32 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none resize-none text-gray-700"
      />
    </div>
  );
}
