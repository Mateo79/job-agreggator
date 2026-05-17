import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { CiLocationOn } from "react-icons/ci";

export default function JobsSection() {
  const [offres, setOffres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState(null);

  const handleOfferClick = (id) => {
    const token = localStorage.getItem('token');

    if (!token) {
      window.location.href = '/login';
      return;
    }

    window.location.href = `/job/${id}`;
  };

  const handleAllOffersClick = (path) => {
    const token = localStorage.getItem('token');

    if (!token) {
      window.location.href = '/login';
      return;
    }

    window.location.href = path;
  };

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/posts`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setOffres(data);
        else setErreur(data.msg);
      })
      .catch(() => setErreur("Erreur de connexion à l'API"))
      .finally(() => setLoading(false));
  }, []);

  

  return (
    <SectionWrapper id="offres" bgClass="bg-gray-50" className="py-20">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Offres récentes</h2>
        <motion.button
          onClick={() => handleAllOffersClick('/offres')}
          whileHover={{ x: 3 }}
          className="text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1"
        >
          Voir toutes les offres
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </motion.button>
      </div>

      {loading && (
        <p className="text-center text-gray-500">Chargement des offres...</p>
      )}
      {erreur && (
        <p className="text-center text-red-500">{erreur}</p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {offres.slice(0,6).map((offre, index) => {
          let contract = "N/A";

          try {
            const parsed = JSON.parse(offre.Type_de_contract);
            contract = Array.isArray(parsed)
              ? parsed.join(", ")
              : parsed;
          } catch {
            contract = offre.Type_de_contract || "N/A";
          }
          
          return(
          
          <motion.div
            key={offre.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ y: -6, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 font-bold text-xs">
                  {offre.company_name?.slice(0, 3).toUpperCase() || '???'}
                </span>
              </div>
              <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">
                {contract}
              </span>
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-1">{offre.title}</h3>
            <p className="text-gray-600 text-sm mb-3">{offre.company_name || 'Entreprise inconnue'}</p>
            <div onClick={() => handleOfferClick(offre.id)}>
              <div className="flex items-center gap-1 text-sm text-gray-500 mb-4">
                <CiLocationOn size={20}/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                {offre.company_location || offre.country || 'Localisation inconnue'}
              </div>

                <button className="w-full py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition">
                  Voir l'offre
                </button>
            </div>
          </motion.div>
        )})}
      </div>
    </SectionWrapper>
  );
}
