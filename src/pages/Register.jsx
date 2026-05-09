import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ScrollNav from '../components/ScrollNav';
import RegisterFormSection from '../components/sections/RegisterFormSection';
import RegisterHeroSection from '../components/sections/RegisterHeroSection';

export default function Register() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 py-12 px-4">      
      <main className="max-w-6xl w-full mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <RegisterFormSection />
        <RegisterHeroSection />
      </main>
      <ScrollNav />
    </div>
  );
}
