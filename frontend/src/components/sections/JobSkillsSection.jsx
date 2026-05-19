import { motion } from 'framer-motion';

export default function JobSkillsSection({ job }) {
  let skills = [];
  if (job?.skills) {
    try {
      const parsed = typeof job.skills === 'string' ? JSON.parse(job.skills) : job.skills;
      skills = Array.isArray(parsed)
        ? parsed.map((s) => (typeof s === 'object' && s !== null ? s.name : s))
        : [];
    } catch {
      skills = [];
    }
  }

  if (skills.length === 0) return null;

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Stack technique</h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 + i * 0.15 }}
            whileHover={{ scale: 1.05 }}
            className="px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium cursor-default"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </div>
  );
}