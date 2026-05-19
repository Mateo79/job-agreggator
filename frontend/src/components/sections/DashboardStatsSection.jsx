import { useEffect, useState } from "react";
import { ImAddressBook } from "react-icons/im";
import { CiSaveDown2 } from "react-icons/ci";
import { FaUserTie } from "react-icons/fa";
import { GiShakingHands } from "react-icons/gi";

export default function DashboardStatsSection() {
    const [stats, setStats] = useState({
        applications: 0,
        interviews: 0,
        offers: 0,
        saved: 0,
    });

    useEffect(() => {
        const fetchStats = async () => {
        try {
            const res = await fetch("http://localhost:3000/dashboard/stats", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            });

            const data = await res.json();

            setStats({
                applications: data.applications || 0,
                interviews: data.interviews || 0,
                offers: data.offers || 0,
                saved: data.saved || 0,
            });
        } catch (err) {
            console.error(err);
        }
        };

        fetchStats();
    }, []);

    return (
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">

            <div className="bg-white p-6 rounded-xl shadow-sm border">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg mb-3 flex items-center justify-center">
                    <ImAddressBook size={30} color="#2563EB" />
                </div>
                <p className="text-2xl font-bold">{stats.applications}</p>
                <p className="text-sm text-gray-500">Candidatures</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg mb-3 flex items-center justify-center">
                <CiSaveDown2 size={30} color="#7C3AED" />
                </div>
                <p className="text-2xl font-bold">{stats.saved}</p>
                <p className="text-sm text-gray-500">Offres sauvegardées</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg mb-3 flex items-center justify-center">
                    <FaUserTie size={30} color="#16A34A" />
                </div>
                <p className="text-2xl font-bold">{stats.interviews}</p>
                <p className="text-sm text-gray-500">Entretiens</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg mb-3 flex items-center justify-center">
                    <GiShakingHands size={30} color="#EA580C" />
                </div>
                <p className="text-2xl font-bold">{stats.offers}</p>
                <p className="text-sm text-gray-500">Propositions reçues</p>
            </div>

        </section>
    );
}