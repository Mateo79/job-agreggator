import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';

const cards = [
  { 
    title: 'Tu es candidat ?', 
    desc: "Crée ton profil et trouve l'opportunité qui correspond à tes compétences.", 
    color: 'blue', 
    icon: '👤', 
    btn: 'Voir les offres', 
    href: '/register' 
  },
  { 
    title: 'Tu es recruteur ?', 
    desc: 'Publie tes offres et trouve les meilleurs talents rapidement.', 
    color: 'purple', 
    icon: '🏢', 
    btn: 'Publier une offre', 
    href: '/register' 
  }
];

export default function CandidateRecruiterSection() {
  return (
    <SectionWrapper id="candidate-recruiter" bgClass="bg-white">
      <div className="grid md:grid-cols-2 gap-8">
        {cards.map((card, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ delay: i * 0.15 }}
            whileHover={{ y: -5 }} 
            className={`bg-gradient-to-br from-${card.color}-50 to-${card.color}-100 p-8 rounded-2xl`}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-12 h-12 bg-${card.color}-600 rounded-xl flex items-center justify-center text-white text-xl`}>
                {card.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{card.title}</h3>
            </div>
            <p className="text-gray-600 mb-6">{card.desc}</p>
            <motion.a 
              href={card.href} 
              whileHover={{ scale: 1.02 }} 
              whileTap={{ scale: 0.98 }} 
              className={`inline-block px-6 py-3 bg-${card.color}-600 hover:bg-${card.color}-700 text-white font-semibold rounded-xl transition`}
            >
              {card.btn}
            </motion.a>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}