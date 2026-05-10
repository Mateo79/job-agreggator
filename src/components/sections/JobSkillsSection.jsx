import { motion } from 'framer-motion';

export default function JobSkillsSection() {
  return (
    // Conteneur statique, j'anime les tags un par un
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Stack technique</h2>
      <div className="flex flex-wrap gap-2">

        <motion.span
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          whileHover={{ scale: 1.05 }}
          className="px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium cursor-default"
        >
          React
        </motion.span>

        <motion.span
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
          whileHover={{ scale: 1.04 }}
          className="px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium cursor-default"
        >
          TypeScript
        </motion.span>

        {/* Délai un peu décalé et y différent */}
        <motion.span
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          whileHover={{ scale: 1.03 }}
          className="px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium cursor-default"
        >
          Node.js
        </motion.span>

        {/* flemme pour le hover */}
        <motion.span
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.95 }}
          className="px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium cursor-default"
        >
          Tailwind
        </motion.span>

        <motion.span
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.15 }}
          whileHover={{ scale: 1.05 }}
          className="px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium cursor-default"
        >
          PostgreSQL
        </motion.span>

        <motion.span
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.4 }}
          whileHover={{ scale: 0.97 }}
          className="px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium cursor-default"
        >
          Docker
        </motion.span>

      </div>
    </div>
  );
}
