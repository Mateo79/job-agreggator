import { GrValidate } from "react-icons/gr";
import { FaUserTie } from "react-icons/fa";
import { CiSaveDown2 } from "react-icons/ci";
import { ImAddressBook } from "react-icons/im";
import { MdOutlineScore } from "react-icons/md";
import { GiShakingHands } from "react-icons/gi";

export default function DashboardStatsSection() {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg mb-3 flex items-center justify-center"><ImAddressBook size={30} color={"#2563EB"}/></div>
            <p className="text-2xl font-bold text-gray-900">12</p>
            <p className="text-sm text-gray-500">Candidatures</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg mb-3 flex items-center justify-center"><CiSaveDown2 size={30} color={"#7C3AED"}/></div>
            <p className="text-2xl font-bold text-gray-900">5</p>
            <p className="text-sm text-gray-500">Offres sauvegardées</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg mb-3 flex items-center justify-center"><FaUserTie size={30} color={"#16A34A"}/></div>
            <p className="text-2xl font-bold text-gray-900">2</p>
            <p className="text-sm text-gray-500">Entretiens</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="w-10 h-10 bg-orange-500/20 rounded-lg mb-3 flex items-center justify-center"><GiShakingHands size={30} color={"#EA580C"}/></div>
            <p className="text-2xl font-bold text-gray-900">3</p>
            <p className="text-sm text-gray-500">Propositions reçues</p>
        </div>
    </section>
  );
}