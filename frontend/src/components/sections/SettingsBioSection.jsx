import { motion } from 'framer-motion';

export default function SettingsBioSection({
  bio,
  setBio
}) {

  const MAX_CHARS = 1500;

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">

      <h3 className="text-lg font-bold text-gray-900 mb-4">
        Ta présentation
      </h3>

      <p className="text-sm text-gray-500 mb-4">
        Dis-nous qui tu es en quelques mots.
      </p>

      <motion.textarea
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        value={bio}
        onChange={(e) =>
          setBio(e.target.value.slice(0, MAX_CHARS))
        }
        placeholder="Ex: Développeur React..."
        className="w-full h-32 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none resize-none text-gray-700"
      />

      <div className="text-right text-xs text-gray-400 mt-2">
        {bio.length}/{MAX_CHARS}
      </div>

    </div>
  );
}