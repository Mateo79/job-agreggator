import { FiFilter } from 'react-icons/fi';

export default function UserApplicationsFilter() {
    return (
        <section className="bg-white p-4 rounded-xl border border-gray-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <FiFilter className="text-gray-400 mt-1" />
                <select className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm w-full sm:w-auto bg-white">
                    <option value="all">Toutes les candidatures</option>
                    <option value="en-cours">En cours</option>
                    <option value="entretien">Entretien planifié</option>
                    <option value="accepte">Accepté</option>
                    <option value="refuse">Refusé</option>
                </select>
            </div>
        </section>
    );
}
