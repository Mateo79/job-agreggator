import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import UserApplicationsHeader from '../components/sections/UserApplicationsHeader';
import UserApplicationsFilter from '../components/sections/UserApplicationsFilter';
import UserApplicationsList from '../components/sections/UserApplicationsList';

export default function UserApplications() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<div className="flex flex-col min-h-screen">
			<Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
			<main className="flex-1 max-w-5xl mx-auto px-4 py-10 space-y-6 w-full">
				<UserApplicationsHeader />
				<UserApplicationsFilter />
				<UserApplicationsList />
			</main>
			<Footer />
		</div>
	);
}
