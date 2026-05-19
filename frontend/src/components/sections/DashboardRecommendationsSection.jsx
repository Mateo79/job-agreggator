import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function DashboardRecommendationsSection() {

  const [offres, setOffres] = useState([]);
  const [displayedJobs, setDisplayedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = 1;

    fetch(`http://localhost:5001/recommendations/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error("Erreur API");
        }
        return res.json();
      })
      .then((data) => {
        const jobs = Array.isArray(data) ? data : [];
          
        const top50 = jobs.slice(0, 50);
          
        setOffres(jobs);
        setDisplayedJobs(shuffleArray(top50).slice(0, 3));
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });

  }, []);

  const refreshJobs = () => {
    const top50 = offres.slice(0, 50);
    setDisplayedJobs(shuffleArray(top50).slice(0, 3));
  };

  return (
    <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Nos recommendations</h2>
        <button
          onClick={refreshJobs}
          className="text-sm px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Rafraîchir
        </button>
      </div>

      {loading && (
        <p className="text-gray-500 text-sm">Chargement...</p>
      )}

      <div className="grid grid-cols-3 gap-4 auto-rows-fr">
        <AnimatePresence mode="popLayout">

          {displayedJobs.map((offre, index) => {

            let contract = offre.Type_de_contract || "N/A";

            if (
              typeof offre.Type_de_contract === "string" &&
              offre.Type_de_contract.startsWith("[")
            ) {
              try {
                const parsed = JSON.parse(offre.Type_de_contract);

                contract = Array.isArray(parsed)
                  ? parsed.join(", ")
                  : parsed;

              } catch (e) {
                console.error(e);
              }
            }

            return (
                <motion.div
                    key={offre.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                >
                <Link to={`/job/${offre.id}`}>
                  <div className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-lg transition-all h-full flex flex-col justify-between">

                    <div className="flex items-start justify-between mb-4">

                      <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-xs">
                          {
                            offre.company_name
                              ?.slice(0, 3)
                              .toUpperCase() || '???'
                          }
                        </span>
                      </div>

                      <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">
                        {contract}
                      </span>

                    </div>

                    <div >
                      <h3 className="text-base font-bold text-gray-900">
                        {offre.title}
                      </h3>

                      <p className="text-gray-500 text-sm">
                        {
                          offre.company_name ||
                          'Entreprise inconnue'
                        }
                      </p>
                    </div>

                    <p className="text-sm text-gray-500 mt-3">
                      {
                        offre.company_location ||
                        'Localisation inconnue'
                      }
                    </p>

                    <span className="text-blue-600 font-medium mt-4">
                      Voir l'offre →
                    </span>

                  </div>
                </Link>
              </motion.div>
            );
          })}

        </AnimatePresence>
      </div>
    </section>
  );
}