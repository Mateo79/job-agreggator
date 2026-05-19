import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function DashboardRecentApplicationsSection() {
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const res = await fetch("http://localhost:3000/applications", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });
        
                const data = await res.json();

                if (Array.isArray(data)) {
                    setApplications(data);
                } else {
                    setApplications([]);
                }
            } catch (err) {
                setApplications([]);
            }
        };

        fetchApplications();
    }, []);

    const statusLabels = {
        pending: "En cours",
        interview: "Entretien",
        rejected: "Refusé",
        accepted: "Accepté",
    };  

    const statusStyles = {
        pending: "text-blue-600 bg-blue-50",
        interview: "text-green-600 bg-green-50",
        rejected: "text-red-600 bg-red-50",
        accepted: "text-purple-600 bg-purple-50",
    };

  return (
    <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold mb-4">Candidatures récentes</h2>

        <div className="overflow-x-auto">
            <table className="w-full text-left">
            <thead className="text-sm text-gray-500 border-b">
                <tr>
                <th className="pb-2">Poste</th>
                <th className="pb-2">Entreprise</th>
                <th className="pb-2">Statut</th>
                <th className="pb-2">Date</th>
                </tr>
            </thead>

            <tbody className="divide-y">
                {applications.slice(0, 3).map((app, index) => (
                        <tr key={index} className="text-sm hover:bg-gray-50 transition">
                        
                        <td className="py-3 font-medium">
                            <Link to={`/job/${app.offre_id}`} className="block w-full h-full">
                                {app.title}
                            </Link>
                        </td>
                    
                        <td className="py-3 text-gray-600">
                            <Link to={`/job/${app.offre_id}`} className="block w-full h-full">
                                {app.company || "N/A"}
                            </Link>
                        </td>
                    
                        <td className="py-3">
                            <Link to={`/job/${app.offre_id}`} className="block w-full h-full">
                                <span
                                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    statusStyles[app.status] || "text-gray-600 bg-gray-100"
                                    }`}
                                >
                                    {statusLabels[app.status] || app.status}
                                </span>
                            </Link>
                        </td>
                                
                        <td className="py-3 text-gray-500">
                            <Link to={`/job/${app.offre_id}`} className="block w-full h-full">
                                {new Date(app.created_at).toLocaleDateString()}
                            </Link>
                        </td>
                                
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </section>
  );
}