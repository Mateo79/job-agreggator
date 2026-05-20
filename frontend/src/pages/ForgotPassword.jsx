import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ScrollNav from '../components/ScrollNav';
import ForgotPasswordFormSection from '../components/sections/ForgotPasswordFormSection';

export default function ForgotPassword() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    return (
        <div className="min-h-screen bg-white">
            <Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => { }} />
            <main className="flex items-center justify-center min-h-[80vh] px-4">
                <ForgotPasswordFormSection />
            </main>
            <Footer />
            <ScrollNav />
        </div>
    );
}
