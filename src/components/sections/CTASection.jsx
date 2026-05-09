import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';

export default function CTASection() {
  return (
    <SectionWrapper bgClass="bg-gradient-to-r from-blue-600 to-blue-800" className="py-20" containerClassName="!max-w-4xl">
      <div className="text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white mb-6"
        >
          Prêt à trouver le job de vos rêves ?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-xl text-blue-100 mb-8"
        >
          Rejoignez des milliers de candidats qui ont déjà choisi la transparence.
        </motion.p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href="/register"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3 bg-white hover:bg-gray-100 text-blue-900 font-semibold rounded-xl transition shadow-lg"
          >
            Créer un compte gratuit
          </motion.a>

          <motion.a
            href="/login"
            whileHover={{ scale: 1.02 }}
            className="px-8 py-3 bg-blue-700 hover:bg-blue-600 text-white font-semibold rounded-xl transition border-2 border-blue-500"
          >
            Déjà inscrit ? Se connecter
          </motion.a>
        </div>

      </div>
    </SectionWrapper>
  );
}
