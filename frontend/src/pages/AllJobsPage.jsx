import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import SectionWrapper from '../components/ui/SectionWrapper';
import OffersHeaderSection from '../components/sections/OffersHeaderSection';
import OffersFilterSection from '../components/sections/OffersFilterSection';
import OffersGridSection from '../components/sections/OffersGridSection';

export default function AllJobsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    location: 'all'
  });

  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/40 to-gray-100">
      <Header
        isMenuOpen={isMenuOpen}
        onToggleMenu={setIsMenuOpen}
        onNavigate={() => {}}
      />
      <main className="py-12">
        <SectionWrapper>
          <OffersHeaderSection />
          <div className="grid lg:grid-cols-4 gap-8 mt-8">
            {/* FILTRES */}
            <OffersFilterSection
              filters={filters}
              setFilters={setFilters}
              setCurrentPage={setCurrentPage}
            />
            {/* GRID */}
            <div className="lg:col-span-3">
              <OffersGridSection
                filters={filters}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              />
            </div>
          </div>
        </SectionWrapper>
      </main>
      <Footer />
    </div>
  );
}