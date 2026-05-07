import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import { FEATURES } from '../../data/landingPage';
import SectionWrapper from '../ui/SectionWrapper';

export default function FeaturesSection() {
  return (
    <SectionWrapper id="pourquoi-nous" bgClass="bg-gray-50" className="py-20">
      <motion.div initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pourquoi choisir JobAggregator ?</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">Nous avons créé une plateforme qui respecte les candidats et valorise la transparence.</p>
      </motion.div>
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{once:true}} className="grid md:grid-cols-3 gap-8">
        {FEATURES.map((f,i) => (
          <motion.div key={i} variants={fadeInUp} whileHover={{borderColor:'#2563eb',boxShadow:'0 10px 25px -5px rgba(0,0,0,0.1)'}} className="p-6 bg-white border-2 border-gray-200 rounded-2xl transition duration-300 shadow-sm">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-4 shadow-md text-xl">{f.icon}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
