import { motion } from 'framer-motion';
import { CiTwitter } from "react-icons/ci";
import { HiMiniLink } from "react-icons/hi2";
import Logo from '/Logo_Git_Your_Job_Without_Text.png';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-5 gap-8 mb-8">
          
          {/* Logo + Description + Réseaux */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-lg"><img src={Logo} alt = "Logo Git Your Job"></img></div>
              <span className="text-xl font-bold text-white">GIT YOUR JOB</span>
            </div>

            <p className="text-sm mb-4">La plateforme de recherche d'emploi transparente et respectueuse des candidats.</p>

            {/* Réseaux sociaux */}
            <div className="flex gap-4 text-xl">
              <motion.a href="#" whileHover={{ y: -4 }} className="text-gray-400 hover:text-white transition"><HiMiniLink size={28}/></motion.a>
              <motion.a href="#" whileHover={{ y: -3 }} className="text-gray-400 hover:text-white transition"><CiTwitter size={30}/></motion.a>
            </div>
          </div>

          {/* Colonne "À propos" */}
          <div>
            <h4 className="text-white font-semibold mb-4">À propos</h4>
            <ul className="space-y-2 text-sm">
              <motion.li whileHover={{ x: 4 }}><a href="#" className="hover:text-blue-400 transition">Qui sommes-nous</a></motion.li>
              <motion.li whileHover={{ x: 3 }}><a href="#" className="hover:text-blue-400 transition">Carrières</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-blue-400 transition">Presse</a></motion.li>
            </ul>
          </div>

          {/* Colonne "Légal" */}
          <div>
            <h4 className="text-white font-semibold mb-4">Légal</h4>
            <ul className="space-y-2 text-sm">
              <motion.li whileHover={{ x: 3 }}><a href="#" className="hover:text-blue-400 transition">CGU</a></motion.li>
              <motion.li whileHover={{ x: 4 }}><a href="#" className="hover:text-blue-400 transition">Confidentialité</a></motion.li>
              <motion.li whileHover={{ x: 2 }}><a href="#" className="hover:text-blue-400 transition">Cookies</a></motion.li>
            </ul>
          </div>

          {/* Colonne "Contact" */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-blue-400 transition">Nous contacter</a></motion.li>
              <motion.li whileHover={{ x: 3 }}><a href="#" className="hover:text-blue-400 transition">FAQ</a></motion.li>
              <motion.li whileHover={{ x: 4 }}><a href="#" className="hover:text-blue-400 transition">Aide</a></motion.li>
            </ul>
          </div>
          
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; 2026 Git Your Job. Projet étudiant Epitech. Tous droits réservés.</p>
        </div>

      </div>
    </footer>
  );
}
