import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ScrollNav from '../components/ScrollNav';
import LoginHeroSection from '../components/sections/LoginHeroSection';
import LoginFormSection from '../components/sections/LoginFormSection';

export default function Login() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => { }} />

      <main className="flex flex-col lg:flex-row">
        <LoginHeroSection />
        <LoginFormSection />
      </main>
      <Footer />
      <ScrollNav />
    </div>
  );
}
