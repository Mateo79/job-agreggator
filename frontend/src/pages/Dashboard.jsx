import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ScrollNav from '../components/ScrollNav';
import DashboardStatsSection from '../components/sections/DashboardStatsSection';
import DashboardRecentApplicationsSection from '../components/sections/DashboardRecentApplicationsSection';
import DashboardRecommendationsSection from '../components/sections/DashboardRecommendationsSection';
import DashboardQuickActionsSection from '../components/sections/DashboardQuickActionsSection';

export default function Dashboard() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <DashboardStatsSection />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <DashboardRecentApplicationsSection />
            <DashboardRecommendationsSection />
          </div>
          <div className="space-y-8">
            <DashboardQuickActionsSection />
          </div>
        </div>
      </main>
      <Footer />
      <ScrollNav />
    </div>
  );
}
