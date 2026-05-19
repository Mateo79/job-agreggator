import { motion } from 'framer-motion';

export default function JobDescriptionSection({ job }) {
  let missions = [];
  if (job?.missions) {
    try {
      missions = typeof job.missions === 'string' ? JSON.parse(job.missions) : job.missions;
    } catch {
      missions = [job.missions];
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 25 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }} 
      transition={{ delay: 0.15 }} 
      className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
    >
      <h2 className="text-xl font-bold text-gray-900 mb-4">Description du poste</h2>
      <p className="text-gray-600 leading-relaxed mb-8">
        {job?.description || '—'}
      </p>

      {missions.length > 0 && (
        <>
          <h3 className="text-lg font-bold text-gray-900 mb-4">Vos missions</h3>
          <ul className="space-y-3">
            {missions.map((mission, i) => (
              <motion.li 
                key={i}
                initial={{ opacity: 0, x: -15 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: 0.3 + i * 0.15 }} 
                className="flex items-start gap-3 text-gray-600"
              >
                <span className="mt-2 w-2 h-2 bg-blue-500 rounded-full shrink-0"></span>
                {mission}
              </motion.li>
            ))}
          </ul>
        </>
      )}
    </motion.div>
  );
}