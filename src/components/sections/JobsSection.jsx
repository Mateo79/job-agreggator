import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, hoverScale } from '../../utils/animations';
import { JOBS } from '../../data/landingPage';
import SectionWrapper from '../ui/SectionWrapper';

export default function JobsSection() {
  return (
    <SectionWrapper id="offres" bgClass="bg-gray-50" className="py-20">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Offres récentes</h2>
        <motion.a href="#" {...hoverScale} className="text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">Voir toutes les offres<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></motion.a>
      </div>
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{once:true}} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {JOBS.map(job => (
          <motion.div key={job.id} variants={fadeInUp} whileHover={{y:-5,boxShadow:'0 10px 25px -5px rgba(0,0,0,0.1)'}} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 bg-${job.color}-100 rounded-lg flex items-center justify-center`}><span className={`text-${job.color}-600 font-bold text-xs`}>{job.logo}</span></div>
              <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">{job.type}</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">{job.title}</h3>
            <p className="text-gray-600 text-sm mb-3">{job.company}</p>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              {job.location}
            </div>
            <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">Voir l'offre</button>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
