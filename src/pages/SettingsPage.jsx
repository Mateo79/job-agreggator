import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import SectionWrapper from '../components/ui/SectionWrapper';
import SettingsHeaderSection from '../components/sections/SettingsHeaderSection';
import SettingsBioSection from '../components/sections/SettingsBioSection';
import SettingsJobPrefsSection from '../components/sections/SettingsJobPrefsSection';
import SettingsFilterPrefsSection from '../components/sections/SettingsFilterPrefsSection';

export default function SettingsPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    // État local pour les sauvegardes
    // Bastian ou Gabin
    const [isSaving, setIsSaving] = useState(false);

    // Auto sauvegarde (Temporaire)
    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            alert('Paramètres enregistrés !');
        }, 600);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/40 to-gray-100">
            <Header isMenuOpen={isMenuOpen} onToggleMenu={setIsMenuOpen} onNavigate={() => { }} />

            <main className="py-12">
                <SectionWrapper>
                    <SettingsHeaderSection onBack={() => window.history.back()} />

                    {/* Grille de choix */}
                    <div className="grid lg:grid-cols-2 gap-6">
                        <SettingsBioSection />
                        <SettingsJobPrefsSection />
                        <SettingsFilterPrefsSection />

                        {/* Bouton de sauvegarde */}
                        <div className="lg:col-span-2 flex justify-end pt-4">
                            <button
                                onClick={handleSave}
                                disabled={isSaving}
                                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl transition shadow-lg shadow-blue-600/30 flex items-center gap-2"
                            >
                                {isSaving ? 'Enregistrement...' : 'Enregistrer les modifications'}
                            </button>
                        </div>
                    </div>
                </SectionWrapper>
            </main>

            <Footer />
        </div>
    );
}
