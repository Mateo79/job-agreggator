import { motion } from 'framer-motion';

export default function JobDescriptionSection() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 25 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }} 
      transition={{ delay: 0.15 }} 
      className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
    >
      <h2 className="text-xl font-bold text-gray-900 mb-4">Description du poste</h2>
      <p className="text-gray-600 leading-relaxed mb-8">Nous recherchons un développeur passionné pour rejoindre notre équipe produit. Vous travaillerez sur des challenges techniques stimulants avec une stack moderne.</p>
      
      <h3 className="text-lg font-bold text-gray-900 mb-4">Vos missions</h3>
      <ul className="space-y-3">
        
        {/* Mission 1 */}
        <motion.li 
          initial={{ opacity: 0, x: -15 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.3 }} 
          className="flex items-start gap-3 text-gray-600"
        >
          <span className="mt-2 w-2 h-2 bg-blue-500 rounded-full shrink-0"></span>
          Maîtrise de React.js et de son écosystème
        </motion.li>

        {/* Mission 2 */}
        <motion.li 
          initial={{ opacity: 0, x: -10 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.45 }} 
          className="flex items-start gap-3 text-gray-600"
        >
          <span className="mt-2 w-2 h-2 bg-blue-500 rounded-full shrink-0"></span>
          Expérience avec TypeScript et Node.js
        </motion.li>

        {/* Mission 3 */}
        <motion.li 
          initial={{ opacity: 0, x: -20 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.6 }} 
          className="flex items-start gap-3 text-gray-600"
        >
          <span className="mt-2 w-2 h-2 bg-blue-500 rounded-full shrink-0"></span>
          Connaissance des bases de données relationnelles
        </motion.li>

        {/* Mission 4 */}
        <motion.li 
          initial={{ opacity: 0, x: -15 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.75 }} 
          className="flex items-start gap-3 text-gray-600"
        >
          <span className="mt-2 w-2 h-2 bg-blue-500 rounded-full shrink-0"></span>
          Esprit d'équipe et bonnes pratiques de code
        </motion.li>

      </ul>
    </motion.div>
  );
}