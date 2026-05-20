import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ScrollNav from '../components/ScrollNav';
import CompanyApplicationsHeader from '../components/sections/CompanyApplicationsHeader';
import CompanyApplicationsFilter from '../components/sections/CompanyApplicationsFilter';
import CompanyApplicationsList from '../components/sections/CompanyApplicationsList';

export default function CompanyApplications() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<div className="min-h-screen bg-gray-50">
			<Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
			<main className="max-w-5xl mx-auto px-4 py-10 space-y-6">
				<CompanyApplicationsHeader />
				<CompanyApplicationsFilter />
				<CompanyApplicationsList />
			</main>
			<Footer />
			<ScrollNav />
		</div>
	);
}
