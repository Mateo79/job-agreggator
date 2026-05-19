import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ScrollNav from '../components/ScrollNav';
import ResetPasswordFormSection from '../components/sections/ResetPasswordFormSection';

export default function ResetPassword() {
    const { token } = useParams();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-white">
            <Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => {}} />
            <main className="flex items-center justify-center min-h-[80vh] px-4">
                <ResetPasswordFormSection token={token} onSuccess={() => navigate('/login')} />
            </main>
            <Footer />
            <ScrollNav />
        </div>
    );
}
