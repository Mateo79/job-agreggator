import { FiExternalLink } from 'react-icons/fi';

export default function UserApplicationsList() {
    return (
        <section className="bg-white p-6 rounded-xl border border-gray-200">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="border-b border-gray-200 text-sm text-gray-500">
                        <tr>
                            <th className="pb-3">Poste</th>
                            <th className="pb-3">Entreprise</th>
                            <th className="pb-3">Date</th>
                            <th className="pb-3">Statut</th>
                            <th className="pb-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-sm">
                        <tr className="hover:bg-gray-50">
                            <td className="py-4 font-medium">DevOps Engineer</td>
                            <td className="py-4 text-gray-600">CloudNine Systems</td>
                            <td className="py-4 text-gray-500">28/04/2024</td>
                            <td className="py-4"><span className="px-2 py-1 rounded bg-green-100 text-green-700 text-xs">Accepté</span></td>
                            <td className="py-4 text-right">
                                <button className="text-blue-600 hover:underline text-xs flex items-center gap-1 ml-auto">
                                    Voir l'offre <FiExternalLink size={14} />
                                </button>
                            </td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                            <td className="py-4 font-medium">UX/UI Designer</td>
                            <td className="py-4 text-gray-600">CreativeHub</td>
                            <td className="py-4 text-gray-500">15/04/2024</td>
                            <td className="py-4"><span className="px-2 py-1 rounded bg-red-100 text-red-700 text-xs">Refusé</span></td>
                            <td className="py-4 text-right">
                                <button className="text-blue-600 hover:underline text-xs flex items-center gap-1 ml-auto">
                                    Voir l'offre <FiExternalLink size={14} />
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
}
