import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';

export default function JobProcessSection() {
  const steps = [
    { label: 'Entretien RH', time: '30 min' },
    { label: 'Test Technique', time: '1h' },
    { label: 'Entretien CTO', time: '45 min' },
    { label: 'Offre', time: 'Final' }
  ];
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Processus de recrutement</h2>
      <div className="relative">
        <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gray-100"></div>
        <div className="space-y-6">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-4 relative z-10">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${i === 0 ? 'bg-blue-600 text-white' : 'bg-white border-2 border-gray-200 text-gray-500'}`}>
                {i + 1}
              </div>
              <div className="bg-gray-50 p-3 rounded-xl flex-1">
                <p className="font-semibold text-gray-900">{step.label}</p>
                <p className="text-xs text-gray-500">{step.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
