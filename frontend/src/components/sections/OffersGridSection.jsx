// ======================================
// OffersGridSection.jsx
// ======================================

import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function OffersGridSection({ filters }) {

  const [offres, setOffres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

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

        console.log("API DATA:", data);

        setOffres(
          Array.isArray(data)
            ? data
            : []
        );
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });

  }, []);

  const filteredJobs = offres
    .filter((job) => {

      // SEARCH
      const matchSearch =
        filters.search === '' ||
        job.title?.toLowerCase().includes(
          filters.search.toLowerCase()
        ) ||
        job.company_name?.toLowerCase().includes(
          filters.search.toLowerCase()
        );

      // CONTRACT
      const contractText =
        typeof job.Type_de_contract === "string"
          ? job.Type_de_contract
          : "";

      const matchType =
        filters.type === 'all' ||
        contractText.includes(filters.type);

      // LOCATION
      const matchLoc =
        filters.location === 'all' ||
        job.company_location
          ?.toLowerCase()
          .includes(filters.location.toLowerCase());

      return (
        matchSearch &&
        matchType &&
        matchLoc
      );
    })
    .sort((a, b) => b.score - a.score);

  console.log("FILTERED:", filteredJobs);

  const totalPages = Math.ceil(
    filteredJobs.length / itemsPerPage
  );

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const paginatedJobs =
    filteredJobs.slice(
      startIndex,
      startIndex + itemsPerPage
    );

  const goNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((p) => p + 1);
    }
  };

  const goPrev = () => {
    if (currentPage > 1) {
      setCurrentPage((p) => p - 1);
    }
  };

  if (loading) {
    return (
      <p className="text-center py-10 text-gray-500">
        Chargement...
      </p>
    );
  }

  if (!loading && filteredJobs.length === 0) {
    return (
      <p className="text-center py-10 text-gray-500">
        Aucune recommandation trouvée.
      </p>
    );
  }

  return (
    <div>

      {/* GRID */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

        <AnimatePresence mode="popLayout">

          {paginatedJobs.map((offre, index) => {

            let contract =
              offre.Type_de_contract || "N/A";
            if (
              typeof offre.Type_de_contract === "string" &&
              offre.Type_de_contract.startsWith("[")
            ) {
              try {

                const parsed = JSON.parse(
                  offre.Type_de_contract
                );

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
                whileHover={{ y: -5 }}
              >

                <Link to={`/job/${offre.id}`}>

                  <div className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-lg transition-all h-full flex flex-col justify-between">

                    {/* TOP */}
                    <div className="flex items-start justify-between mb-4">

                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">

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

                    {/* CONTENT */}
                    <div>

                      <h3 className="text-lg font-bold text-gray-900">
                        {offre.title}
                      </h3>

                      <p className="text-gray-500 text-sm">
                        {
                          offre.company_name ||
                          'Entreprise inconnue'
                        }
                      </p>

                    </div>

                    {/* LOCATION */}
                    <p className="text-sm text-gray-500 mt-3">
                      {
                        offre.company_location ||
                        'Localisation inconnue'
                      }
                    </p>
                    {/* CTA */}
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

      {/* PAGINATION */}
      <div className="flex items-center justify-center gap-4 mt-10">

        <button
          onClick={goPrev}
          disabled={currentPage === 1}
          className="px-4 py-2 border rounded-lg disabled:opacity-40"
        >
          Précédent
        </button>

        <span className="text-sm text-gray-600">
          Page {currentPage} / {totalPages || 1}
        </span>

        <button
          onClick={goNext}
          disabled={
            currentPage === totalPages ||
            totalPages === 0
          }
          className="px-4 py-2 border rounded-lg disabled:opacity-40"
        >
          Suivant
        </button>

      </div>

    </div>
  );
}