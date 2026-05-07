import { motion } from 'framer-motion';
import { useCountUp } from '../../hooks/useCountUp';
import { STATS, TRUSTED_COMPANIES } from '../../data/landingPage';
import SectionWrapper from '../ui/SectionWrapper';

export default function TestimonialsSection() {
  return (
    <>
      {/* Marque */}
      <section className="py-16 bg-white overflow-hidden">
        <h3 className="text-xl font-bold text-gray-900 text-center mb-8">Ils nous font confiance</h3>
        <div className="relative flex overflow-hidden">
          <motion.div animate={{x:["0%","-50%"]}} transition={{duration:25,ease:"linear",repeat:Infinity}} className="flex gap-16 whitespace-nowrap">
            {[...TRUSTED_COMPANIES,...TRUSTED_COMPANIES].map((c,i)=><motion.span key={i} whileHover={{scale:1.1,color:"#1f2937"}} className="text-2xl font-bold text-gray-400 transition cursor-default">{c}</motion.span>)}
          </motion.div>
        </div>
      </section>

      {/* Témoignages + Stats */}
      <SectionWrapper bgClass="bg-gray-50" className="py-20">
        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true}} className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Ce que disent nos utilisateurs</h3>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center shrink-0"><span className="text-gray-600 font-bold">SM</span></div>
              <div>
                <div className="flex items-center gap-1 mb-2">{[...Array(5)].map((_,i)=><svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-.39 1.337.588 1.81l3.462 0a1 1 0 00.95-.69l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z"/></svg>)}</div>
                <p className="text-gray-600 mb-2">"Grâce à cette plateforme, j'ai trouvé mon stage de fin d'études en seulement 2 semaines !"</p>
                <p className="text-sm font-semibold text-gray-900">Sophie Martin</p>
                <p className="text-sm text-gray-500">Étudiante en Informatique</p>
              </div>
            </div>
          </motion.div>

          <motion.div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-6">En quelques chiffres</h3>
            <div className="space-y-4">
              {STATS.map((stat,i)=>{const count=useCountUp(stat.value,1800,true);return(<motion.div key={i} initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:i*0.2}} className="flex items-center gap-3"><div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-lg">{stat.icon}</div><div><p className="text-2xl font-bold">+{count}</p><p className="text-sm text-blue-200">{stat.label}</p></div></motion.div>)})}
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </>
  );
}
