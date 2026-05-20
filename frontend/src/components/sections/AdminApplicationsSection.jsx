import { useEffect, useState } from "react";

export default function AdminApplicationsSection() {
    const [applications, setApplications] = useState([]);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [inputPage, setInputPage] = useState("");

    const limit = 10;
    const totalPages = Math.ceil(total / limit);
    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchApplications();
    }, [page, search, status]);

    const fetchApplications = async () => {
        const res = await fetch(
            `http://localhost:3000/admin/applications?page=${page}&limit=${limit}&search=${search}&status=${status}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await res.json();
        setApplications(data.data);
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

    const deleteApplication = async (id) => {
        const confirmDelete = window.confirm("Supprimer cette candidature ?");
        if (!confirmDelete) return;
        
        try {
            await fetch(`http://localhost:3000/admin/applications/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
        
            fetchApplications(); // refresh
        } catch (err) {
            console.error("Erreur suppression:", err);
        }
    };

    return (
        <section className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <h2 className="text-xl font-bold mb-4">
                Suivi des candidatures
            </h2>

            <p className="text-gray-400 mb-4">
                Vue globale des candidatures avec pagination, recherche et filtres.
            </p>

            {/* SEARCH */}
            <input
                value={search}
                onChange={handleSearch}
                placeholder="Rechercher user, email, offre ou entreprise..."
                className="w-full mb-3 p-2 rounded bg-gray-900 border border-gray-700 text-white"
            />

            {/* STATUS FILTER */}
            <select
                value={status}
                onChange={(e) => {
                    setStatus(e.target.value);
                    setPage(1);
                }}
                className="mb-4 p-2 rounded bg-gray-900 border border-gray-700 text-white"
            >
                <option value="">Tous</option>
                <option value="pending">Pending</option>
                <option value="interview">Interview</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
            </select>

            {/* LIST */}
            <div className="space-y-2">
                {applications.map((app) => (
                    <div
                        key={app.id}
                        className="p-3 bg-gray-900 rounded border border-gray-700"
                    >
                        <div className="flex justify-between">
                            <div>
                                <p className="font-semibold">
                                    {app.name} {app.surname}
                                </p>
                                <p className="text-sm text-gray-400">{app.email}</p>
                            </div>
                                
                            <div className="text-right">
                                <p className="font-semibold">{app.title}</p>
                                <p className="text-sm text-gray-400">
                                    {app.company_name}
                                </p>
                            </div>
                        </div>
                                
                        <div className="mt-2 flex justify-between items-center text-sm text-gray-400">
                            <span>Status: {app.status}</span>
                            <span>
                                {new Date(app.created_at).toLocaleDateString()}
                            </span>
                        </div>
                                
                        {/* DELETE BUTTON */}
                        <div className="mt-3 flex justify-end">
                            <button
                                onClick={() => deleteApplication(app.id)}
                                className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-white text-sm"
                            >
                                Supprimer
                            </button>
                        </div>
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

                {/* INPUT PAGE */}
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