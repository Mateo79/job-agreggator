import { FiBriefcase } from 'react-icons/fi';

export default function UserApplicationsHeader() {
    return (
        <section className="bg-white p-6 rounded-xl border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <FiBriefcase className="text-blue-600" /> Mes candidatures
                </h1>
                <p className="text-gray-500 mt-1">Suivez l'avancement de vos postulatures en temps réel.</p>
            </div>
            <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg border border-blue-200 font-medium text-sm">
                3 candidatures actives
            </div>
        </section>
    );
}
