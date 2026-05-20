import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminJobsSection() {
    const [offres, setOffres] = useState([]);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");
    const [inputPage, setInputPage] = useState("");
    const navigate = useNavigate();

    const limit = 10;
    const totalPages = Math.ceil(total / limit);
    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchOffres();
        fetchCount();
    }, [page, search]);

    const fetchOffres = async () => {
        const res = await fetch(
            `http://localhost:3000/admin/offres?page=${page}&limit=${limit}&search=${search}`,
            {
                headers: { Authorization: `Bearer ${token}` },
            }
        );

        const data = await res.json();
        setOffres(data);
    };

    const fetchCount = async () => {
        const res = await fetch(
            `http://localhost:3000/admin/offres/count?search=${search}`,
            {
                headers: { Authorization: `Bearer ${token}` },
            }
        );

        const data = await res.json();
        setTotal(data.total);
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
        setPage(1);
    };

    const goToPage = () => {
        const p = parseInt(inputPage);
        if (!isNaN(p) && p >= 1 && p <= totalPages) {
            setPage(p);
        }
        setInputPage("");
    };

    const deleteOffre = async (id) => {
        const confirmDelete = window.confirm("Supprimer cette offre ?");
        if (!confirmDelete) return;

        try {
            await fetch(`http://localhost:3000/admin/offres/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            fetchOffres();
            fetchCount();
        } catch (err) {
            console.error("Erreur suppression:", err);
        }
    };

    return (
        <section className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <h2 className="text-xl font-bold mb-4">Gestion des offres</h2>

            {/* SEARCH BAR */}
            <input
                value={search}
                onChange={handleSearch}
                placeholder="Rechercher une offre ou une entreprise..."
                className="w-full mb-4 p-2 rounded bg-gray-900 border border-gray-700 text-white"
            />

            {/* LIST */}
            <div className="space-y-3">
                {offres.map((offre) => (
                    <div
                        key={offre.id}
                        onClick={() => navigate(`/job/${offre.id}`)}
                        className="p-3 bg-gray-900 rounded-lg border border-gray-700 flex justify-between items-center cursor-pointer hover:bg-gray-800 transition"
                    >
                        <div>
                            <h3 className="font-semibold">{offre.title}</h3>
                            <p className="text-sm text-gray-400">
                                {offre.company_name}
                            </p>
                        </div>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                deleteOffre(offre.id);
                            }}
                            className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-white"
                        >
                            Supprimer
                        </button>
                    </div>
                ))}
            </div>

            {/* PAGINATION */}
            <div className="flex flex-col gap-3 mt-6 items-center">

                <div className="flex gap-2 items-center">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                        className="px-3 py-1 bg-gray-700 rounded disabled:opacity-40"
                    >
                        Prev
                    </button>

                    <span className="text-gray-300">
                        Page {page} / {totalPages || 1}
                    </span>

                    <button
                        disabled={page >= totalPages}
                        onClick={() => setPage(page + 1)}
                        className="px-3 py-1 bg-gray-700 rounded disabled:opacity-40"
                    >
                        Next
                    </button>
                </div>

                {/* JUMP INPUT */}
                <div className="flex gap-2 items-center">
                    <input
                        value={inputPage}
                        onChange={(e) => setInputPage(e.target.value)}
                        placeholder="Page..."
                        className="w-20 p-1 text-center rounded bg-gray-900 border border-gray-700 text-white"
                    />
                    <button
                        onClick={goToPage}
                        className="px-3 py-1 bg-blue-600 rounded"
                    >
                        Aller
                    </button>
                </div>
            </div>
        </section>
    );
}