import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SectionWrapper from '../components/ui/SectionWrapper';
import JobHeaderSection from '../components/sections/JobHeaderSection';
import JobDescriptionSection from '../components/sections/JobDescriptionSection';
import JobSkillsSection from '../components/sections/JobSkillsSection';
import JobSidebar from '../components/sections/JobSidebar';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    setError(null);

    fetch(`${API_URL}/posts/${id}`)
      .then((res) => {
        if (res.status === 404) throw new Error('404');
        if (!res.ok) throw new Error('server');
        return res.json();
      })
      .then((data) => {
        setJob(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.message === '404') {
          navigate('/offres', { replace: true });
        } else {
          setError("Une erreur est survenue. Veuillez réessayer.");
          setLoading(false);
        }
      });
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-gray-400">
          <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
          <p className="text-sm font-medium">Chargement de l'offre…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-red-500 font-medium">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      <SectionWrapper className="pt-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <JobHeaderSection job={job} />
            <JobDescriptionSection job={job} />
            <JobSkillsSection job={job} />
          </div>
          <JobSidebar job={job} />
        </div>
      </SectionWrapper>
    </div>
  );
}