import { motion } from 'framer-motion';
import { useCountUp } from '../../hooks/useCountUp';
import SectionWrapper from '../ui/SectionWrapper';
import { IoPersonOutline } from "react-icons/io5";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { PiBuildingApartmentLight } from "react-icons/pi";

export default function TestimonialsSection() {
  const offersCount = useCountUp(500, 1600, true);
  const usersCount = useCountUp(2000, 1800, true);
  const partnersCount = useCountUp(100, 2200, true);

  return (
    <>
      {/* Animation de la bande intérieure des marques */}
      <section className="py-16 bg-white overflow-hidden">
        <h3 className="text-xl font-bold text-gray-900 text-center mb-8">Ils nous font confiance</h3>
        <div className="relative flex overflow-hidden">
          <motion.div animate={{x:["0%","-50%"]}} transition={{duration:25,ease:"linear",repeat:Infinity}} className="flex gap-16 whitespace-nowrap">
            {/* Entreprises  + dupliquées pour la boucle infinie */}
            <motion.span whileHover={{scale:1.06,color:"#1f2937"}} className="text-2xl font-bold text-gray-400 transition cursor-default">Google</motion.span>
            <motion.span whileHover={{scale:1.04,color:"#1f2937"}} className="text-2xl font-bold text-gray-400 transition cursor-default">Microsoft</motion.span>
            <motion.span whileHover={{scale:1.07,color:"#1f2937"}} className="text-2xl font-bold text-gray-400 transition cursor-default">Airbnb</motion.span>
            <motion.span whileHover={{scale:1.05,color:"#1f2937"}} className="text-2xl font-bold text-gray-400 transition cursor-default">Amazon</motion.span>
            <motion.span whileHover={{scale:1.06,color:"#1f2937"}} className="text-2xl font-bold text-gray-400 transition cursor-default">LinkedIn</motion.span>
            <motion.span whileHover={{scale:1.08,color:"#1f2937"}} className="text-2xl font-bold text-gray-400 transition cursor-default">Spotify</motion.span>
            
            {/* Doublon identique pour assurer la transition fluide */}
            <motion.span whileHover={{scale:1.06,color:"#1f2937"}} className="text-2xl font-bold text-gray-400 transition cursor-default">Google</motion.span>
            <motion.span whileHover={{scale:1.04,color:"#1f2937"}} className="text-2xl font-bold text-gray-400 transition cursor-default">Microsoft</motion.span>
            <motion.span whileHover={{scale:1.07,color:"#1f2937"}} className="text-2xl font-bold text-gray-400 transition cursor-default">Airbnb</motion.span>
            <motion.span whileHover={{scale:1.05,color:"#1f2937"}} className="text-2xl font-bold text-gray-400 transition cursor-default">Amazon</motion.span>
            <motion.span whileHover={{scale:1.06,color:"#1f2937"}} className="text-2xl font-bold text-gray-400 transition cursor-default">LinkedIn</motion.span>
            <motion.span whileHover={{scale:1.08,color:"#1f2937"}} className="text-2xl font-bold text-gray-400 transition cursor-default">Spotify</motion.span>
          </motion.div>
        </div>
      </section>

      {/* Témoignages et Stats */}
      <SectionWrapper bgClass="bg-gray-50" className="py-20">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Animation de l'entré des témoignages */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Ce que disent nos utilisateurs</h3>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center shrink-0"><span className="text-gray-600 font-bold">SM</span></div>
              <div>
                {/* 5 étoiles en dur */}
                <div className="flex items-center gap-1 mb-2">
                  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-.39 1.337.588 1.81l3.462 0a1 1 0 00.95-.69l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z"/></svg>
                  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-.39 1.337.588 1.81l3.462 0a1 1 0 00.95-.69l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z"/></svg>
                  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-.39 1.337.588 1.81l3.462 0a1 1 0 00.95-.69l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z"/></svg>
                  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-.39 1.337.588 1.81l3.462 0a1 1 0 00.95-.69l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z"/></svg>
                  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-.39 1.337.588 1.81l3.462 0a1 1 0 00.95-.69l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z"/></svg>
                </div>
                <p className="text-gray-600 mb-2">"Grâce à cette plateforme, j'ai trouvé mon stage de fin d'études en seulement 2 semaines !"</p>
                <p className="text-sm font-semibold text-gray-900">Sophie Martin</p>
                <p className="text-sm text-gray-500">Étudiante en Informatique</p>
              </div>
            </div>
          </motion.div>

          {/* Animation de chaques lignes individuellement */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-2xl text-white"
          >
            <h3 className="text-2xl font-bold mb-6">En quelques chiffres</h3>
            <div className="space-y-4">
              
              <motion.div
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-lg"><FaMagnifyingGlass /></div>
                <div>
                  <p className="text-2xl font-bold">+{offersCount}</p>
                  <p className="text-sm text-blue-200">Offres disponibles</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.75 }}
                whileHover={{ x: 6 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-lg"><IoPersonOutline /></div>
                <div>
                  <p className="text-2xl font-bold">+{usersCount}</p>
                  <p className="text-sm text-blue-200">Candidats inscrits</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.95 }}
                whileHover={{ scale: 1.03 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-lg"><PiBuildingApartmentLight /></div>
                <div>
                  <p className="text-2xl font-bold">+{partnersCount}</p>
                  <p className="text-sm text-blue-200">Entreprises partenaires</p>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </SectionWrapper>
    </>
  );
}
