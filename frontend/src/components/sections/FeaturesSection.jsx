import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';
import { TbUserDollar } from "react-icons/tb";
import { LuNotebookPen } from "react-icons/lu";
import { IoMdStopwatch } from "react-icons/io";

export default function FeaturesSection() {
  return (
    <SectionWrapper id="pourquoi-nous" bgClass="bg-gray-50" className="py-20">

      {/* titre section */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pourquoi choisir JobAggregator ?</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">Nous avons créé une plateforme qui respecte les candidats et valorise la transparence.</p>
      </div>

      {/* 3 cartes */}
      <div className="grid md:grid-cols-3 gap-8">

        {/* salaires */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          whileHover={{ y: -6, borderColor: '#2563eb', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
          className="p-6 bg-white border-2 border-gray-200 rounded-2xl transition duration-300 shadow-sm"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-4 shadow-md text-xl">
            <TbUserDollar size = {30} color = {'white'}/>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Salaires toujours affichés</h3>
          <p className="text-gray-600">
            Fini les offres sans fourchette de salaire. Chez nous, la transparence salariale est obligatoire.
          </p>
        </motion.div>

        {/* processus, scale en plus sur celle-là */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          whileHover={{ scale: 1.03, y: -4, borderColor: '#2563eb', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
          className="p-6 bg-white border-2 border-gray-200 rounded-2xl transition duration-300 shadow-sm"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-4 shadow-md text-xl">
            <LuNotebookPen size = {30} color = {'white'}/>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Processus clairs</h3>
          <p className="text-gray-600">
            Chaque entreprise décrit ses étapes de recrutement. Vous savez exactement à quoi vous attendre.
          </p>
        </motion.div>

        {/* délais */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
          whileHover={{ y: -8, borderColor: '#2563eb', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
          className="p-6 bg-white border-2 border-gray-200 rounded-2xl transition duration-300 shadow-sm"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-4 shadow-md text-xl">
            <IoMdStopwatch size={30} color={'white'}/>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Délais de réponse garantis</h3>
          <p className="text-gray-600">
            Les entreprises s'engagent sur un délai de réponse. Fini le ghosting après un entretien.
          </p>
        </motion.div>

      </div>
    </SectionWrapper>
  );
}