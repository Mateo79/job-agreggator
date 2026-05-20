import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ScrollNav from '../components/ScrollNav';
import CompanyHeaderSection from '../components/sections/CompanyHeaderSection';
import CompanyStatsSection from '../components/sections/CompanyStatsSection';
import CompanyActionsSection from '../components/sections/CompanyActionsSection';
import CompanyOffersListSection from '../components/sections/CompanyOffersListSection';
import CreateOfferModal from '../components/sections/CreateOfferModal';

export default function CompanyDashboard() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isModalOpen, setIsModalOpen] = useState(false);

	return (
		<div className="min-h-screen bg-gray-50">
			<Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
			<main className="max-w-5xl mx-auto px-4 py-10 space-y-6">
				<CompanyHeaderSection onCreateClick={() => setIsModalOpen(true)} />
				<CompanyStatsSection />
				<CompanyActionsSection />
				<CompanyOffersListSection />
			</main>
			<Footer />
			<ScrollNav />
			{isModalOpen && <CreateOfferModal onClose={() => setIsModalOpen(false)} />}
		</div>
	);
}
