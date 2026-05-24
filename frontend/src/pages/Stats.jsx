import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import StatsOverview from '../components/sections/StatsOverview';
import StatsCharts from '../components/sections/StatsCharts';

export default function Stats() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<div className="flex flex-col min-h-screen bg-gray-50">
			<Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
			<main className="flex-1 max-w-6xl mx-auto px-4 py-10 space-y-6 w-full">
				<StatsOverview />
				<StatsCharts />
			</main>
			<Footer />
		</div>
	);
}
