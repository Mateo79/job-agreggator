import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ScrollNav from '../components/ScrollNav';
import AdminOverviewSection from '../components/sections/AdminOverviewSection';
import AdminUsersSection from '../components/sections/AdminUsersSection';
import AdminJobsSection from '../components/sections/AdminJobsSection';
import AdminApplicationsSection from '../components/sections/AdminApplicationsSection';

export default function Admin() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      <Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-700 pb-2">
            <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 text-sm font-medium rounded-t-lg transition ${
                activeTab === 'overview'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
            >
                Vue d'ensemble
            </button>
            <button
                onClick={() => setActiveTab('users')}
                className={`px-4 py-2 text-sm font-medium rounded-t-lg transition ${
                activeTab === 'users'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
            >
                Utilisateurs
            </button>
            <button
                onClick={() => setActiveTab('jobs')}
                className={`px-4 py-2 text-sm font-medium rounded-t-lg transition ${
                activeTab === 'jobs'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
            >
                Offres
            </button>
            <button
                onClick={() => setActiveTab('applications')}
                className={`px-4 py-2 text-sm font-medium rounded-t-lg transition ${
                activeTab === 'applications'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
            >
                Candidatures
            </button>
        </div>

        {activeTab === 'overview' && <AdminOverviewSection />}
        {activeTab === 'users' && <AdminUsersSection />}
        {activeTab === 'jobs' && <AdminJobsSection />}
        {activeTab === 'applications' && <AdminApplicationsSection />}
        </main>

        <Footer />
        <ScrollNav />
    </div>
  );
}