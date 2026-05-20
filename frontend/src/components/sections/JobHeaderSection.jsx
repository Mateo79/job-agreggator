import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BiArrowBack } from "react-icons/bi";
import { IoBriefcaseOutline } from "react-icons/io5";
import { CiLocationOn } from "react-icons/ci";
import { TbUserDollar } from "react-icons/tb";
import { FaUserTie } from "react-icons/fa6";
import { IoHomeOutline } from "react-icons/io5";

export default function JobHeaderSection({ job }) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/offres');
    }
  };

  const initials = job?.company_name?.slice(0, 2).toUpperCase() || '??';

  const salary =
    job?.salary_min && job?.salary_max
      ? `${job.salary_min} – ${job.salary_max} ${job?.salary_currency || '€'}`
      : job?.salary_min
      ? `À partir de ${job.salary_min} ${job?.salary_currency || '€'}`
      : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
    >
      <button
        onClick={handleBack}
        className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 transition font-medium mb-6 group"
      >
        <div className="p-1 rounded-full bg-gray-100 group-hover:bg-blue-50 transition">
          <BiArrowBack size={18} className="transform group-hover:-translate-x-1 transition" />
        </div>
        Retour
      </button>

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="flex flex-col sm:flex-row items-start gap-6"
      >
        <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 text-2xl font-bold shadow-inner">
          {initials}
        </div>

        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {job?.title || '—'}
          </h1>
          <p className="text-lg text-blue-600 font-medium">
            {job?.company_name || '—'}
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.45 }}
        className="flex flex-wrap gap-3 mt-6"
      >
        {job?.Type_de_contract && (
          <span className="px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold">
            <div className="flex items-center gap-1">
              <IoBriefcaseOutline size={15} /> {job.Type_de_contract}
            </div>
          </span>
        )}

        {job?.company_location && (
          <span className="px-4 py-1.5 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
            <div className="flex items-center gap-1">
              <CiLocationOn color="blue" size={20} /> {job.company_location}
            </div>
          </span>
        )}

        {job?.remote_days && (
          <span className="px-4 py-1.5 bg-purple-50 text-purple-700 rounded-full text-sm font-medium">
            <div className="flex items-center gap-1">
              <IoHomeOutline size={15} /> {job.remote_days} jours de remote
            </div>
          </span>
        )}

        {salary && (
          <span className="px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-medium">
            <div className="flex items-center gap-1">
              <TbUserDollar size={20} /> {salary}
            </div>
          </span>
        )}

        {job?.experience && (
          <span className="px-4 py-1.5 bg-orange-50 text-orange-700 rounded-full text-sm font-medium">
            <div className="flex items-center gap-1">
              <FaUserTie size={15} /> {job.experience} ans d'expérience
            </div>
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}