import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const MAX_APPLY = 3;

export default function JobSidebar({ job }) {
  const [status, setStatus] = useState('idle');
  const [applyCount, setApplyCount] = useState(0);

  useEffect(() => {
    if (!job?.id) return;
    const token = localStorage.getItem('token');
    if (!token) return;

    fetch(`${API_URL}/apply/${job.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        if (!data) return;
        setApplyCount(data.apply_count);
        if (data.apply_count >= MAX_APPLY) setStatus('maxed');
        else if (data.apply_count > 0) setStatus('success');
      })
      .catch(() => {});
  }, [job?.id]);

  const initials = job?.company_name?.slice(0, 2).toUpperCase() || '??';

  let sectorsDisplay = '—';
  if (job?.company_sectors) {
    try {
      const parsed = JSON.parse(job.company_sectors);
      sectorsDisplay = Array.isArray(parsed) ? parsed.join(', ') : parsed;
    } catch {
      sectorsDisplay = job.company_sectors;
    }
  }

  async function handleApply() {
    const token = localStorage.getItem('token');

    if (!token) {
      setStatus('unauth');
      return;
    }

    setStatus('loading');

    try {
      const res = await fetch(`${API_URL}/apply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ offre_id: job.id }),
      });

      if (res.status === 401 || res.status === 403) {
        setStatus('unauth');
        return;
      }

      const data = await res.json();

      if (res.status === 429) {
        setApplyCount(data.apply_count);
        setStatus('maxed');
        return;
      }

      if (!res.ok) throw new Error();

      setApplyCount(data.apply_count);
      if (data.apply_count >= MAX_APPLY) {
        setStatus('maxed');
      } else {
        setStatus('success');
      }

    } catch {
      setStatus('error');
    }
  }

  const buttonConfig = {
    idle:    { label: 'Postuler maintenant',          cls: 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/30', disabled: false },
    loading: { label: 'Envoi en cours…',              cls: 'bg-blue-400 cursor-wait shadow-blue-400/20',        disabled: true  },
    success: { label: 'Postuler à nouveau',         cls: 'bg-green-500 hover:bg-green-600 shadow-green-500/20', disabled: false },
    error:   { label: 'Erreur, réessayer',          cls: 'bg-red-500 hover:bg-red-600 shadow-red-500/20',     disabled: false },
    unauth:  { label: 'Connectez-vous pour postuler', cls: 'bg-gray-400 cursor-default shadow-none',            disabled: true  },
    maxed:   { label: 'Limite atteinte',           cls: 'bg-gray-300 cursor-not-allowed shadow-none text-gray-500', disabled: true },
  }[status];

  const subtext = {
    success: `Candidature ${applyCount}/${MAX_APPLY} envoyée. Bonne chance !`,
    maxed:   `Limite de ${MAX_APPLY} candidatures atteinte pour cette offre.`,
    unauth:  'Vous devez être connecté',
    error:   'Une erreur est survenue',
    loading: '',
    idle:    'Réponse garantie sous 5 jours',
  }[status];

  return (
    <aside className="space-y-6">

      <motion.div
        initial={{ opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="sticky top-24"
      >
        <button
          onClick={handleApply}
          disabled={buttonConfig.disabled}
          className={`w-full py-4 text-white text-lg font-bold rounded-2xl shadow-lg transition transform ${buttonConfig.cls} ${!buttonConfig.disabled ? 'hover:-translate-y-1 hover:scale-[1.05] active:scale-[0.97]' : ''}`}
        >
          {status === 'loading' ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Envoi en cours…
            </span>
          ) : buttonConfig.label}
        </button>

        {/* Barre de progression des tentatives */}
        {applyCount > 0 && (
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Tentatives</span>
              <span>{applyCount}/{MAX_APPLY}</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(applyCount / MAX_APPLY) * 100}%` }}
                transition={{ duration: 0.4 }}
                className={`h-full rounded-full ${applyCount >= MAX_APPLY ? 'bg-red-400' : 'bg-blue-500'}`}
              />
            </div>
          </div>
        )}

        <p className={`text-center text-xs mt-3 ${status === 'maxed' ? 'text-red-400' : status === 'success' ? 'text-green-500' : 'text-gray-400'}`}>
          {subtext}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
      >
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">À propos de l'entreprise</h3>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold">
            {initials}
          </div>
          <div>
            <p className="font-bold text-gray-900">{job?.company_name || '-'}</p>
            <p className="text-xs text-gray-500">{job?.company_type || '-'}</p>
          </div>
        </div>
        <div className="space-y-3 text-sm">
          {job?.company_location && (
            <div className="flex justify-between py-2 border-b border-gray-50">
              <span className="text-gray-500">Localisation</span>
              <span className="font-medium text-gray-900">{job.company_location}</span>
            </div>
          )}
          {job?.company_sectors && (
            <div className="flex justify-between py-2 border-b border-gray-50">
              <span className="text-gray-500">Secteur</span>
              <span className="font-medium text-gray-900 text-right max-w-[60%]">{sectorsDisplay}</span>
            </div>
          )}
          {job?.recurrence && (
            <div className="flex justify-between py-2">
              <span className="text-gray-500">Récurrence</span>
              <span className="font-medium text-gray-900">{job.recurrence}</span>
            </div>
          )}
        </div>
      </motion.div>

    </aside>
  );
}