import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import { STEPS } from '../../data/landingPage';
import SectionWrapper from '../ui/SectionWrapper';

export default function HowItWorksSection() {
  return (
    <SectionWrapper id="comment-ca-marche" bgClass="bg-white" className="py-20">
      <motion.h2 initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-16">Comment ça marche ?</motion.h2>
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{once:true}} className="grid md:grid-cols-3 gap-8">
        {STEPS.map(step => (
          <motion.div key={step.num} variants={fadeInUp} whileHover={{y:-5}} className="text-center p-6 cursor-default">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">{step.num}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
            <p className="text-gray-600 text-sm">{step.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
