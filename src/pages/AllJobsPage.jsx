import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import SectionWrapper from '../components/ui/SectionWrapper';
import OffersHeaderSection from '../components/sections/OffersHeaderSection';
import OffersFilterSection from '../components/sections/OffersFilterSection';
import OffersGridSection from '../components/sections/OffersGridSection';

export default function AllJobsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Réinitialisation des filtres à chaques visites
  const [filters, setFilters] = useState({ search: '', type: 'all', location: 'all' });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/40 to-gray-100">
      <Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => { }} />

      <main className="py-12">
        <SectionWrapper>
          <OffersHeaderSection />
          <div className="grid lg:grid-cols-4 gap-8 mt-8">
            <OffersFilterSection filters={filters} setFilters={setFilters} />
            <div className="lg:col-span-3">
              <OffersGridSection filters={filters} />
            </div>
          </div>
        </SectionWrapper>
      </main>

      <Footer />
    </div>
  );
}