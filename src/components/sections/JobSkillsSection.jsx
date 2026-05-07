import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';

export default function JobSkillsSection() {
  const skills = ['React', 'TypeScript', 'Node.js', 'Tailwind', 'PostgreSQL', 'Docker'];
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Stack technique</h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((tech) => (
          <span key={tech} className="px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium">{tech}</span>
        ))}
      </div>
    </motion.div>
  );
}
