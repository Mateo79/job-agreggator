import { useEffect, useState } from 'react';

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import SectionWrapper from '../components/ui/SectionWrapper';

import SettingsHeaderSection from '../components/sections/SettingsHeaderSection';
import SettingsBioSection from '../components/sections/SettingsBioSection';
import SettingsJobPrefsSection from '../components/sections/SettingsJobPrefsSection';
import SettingsFilterPrefsSection from '../components/sections/SettingsFilterPrefsSection';
import SettingsSkillsSection from '../components/sections/SettingsSkillsSection';

export default function SettingsPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [bio, setBio] = useState('');
    const [locations, setLocations] = useState([]);
    const [minSalary, setMinSalary] = useState(0);
    const [skills, setSkills] = useState("");
    const token = localStorage.getItem('token');

    useEffect(() => {
        if (!token) {
            window.location.href = "/login";
            return;
        }
        fetch(`${import.meta.env.VITE_API_URL}/getsettings`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => res.json())
            .then(data => {
                setBio(data.bio || '');
                setLocations(data.locations || []);
                setMinSalary(data.min_salary || 0);
                setSkills(data.skills || "");
            })
            .catch(err => {
                console.error(err);
            });
    }, []);
    const handleSave = async () => {
        try {
            setIsSaving(true);
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/savesettings`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        bio,
                        locations,
                        minSalary,
                        skills
                    })
                }
            );
            const data = await response.json();
            alert(data.msg);
        } catch (err) {
            console.error(err);
            alert("Erreur sauvegarde");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/40 to-gray-100">
            <Header
                isMenuOpen={isMenuOpen}
                onToggleMenu={setIsMenuOpen}
                onNavigate={() => { }}
            />
            <main className="py-12">
                <SectionWrapper>

                    <SettingsHeaderSection
                        onBack={() => window.history.back()}
                    />
                    <div className="grid lg:grid-cols-2 gap-6">
                        <SettingsBioSection
                            bio={bio}
                            setBio={setBio}
                        />
                        <SettingsJobPrefsSection />
                        <SettingsFilterPrefsSection
                            locations={locations}
                            setLocations={setLocations}
                            minSalary={minSalary}
                            setMinSalary={setMinSalary}
                        />
                        <SettingsSkillsSection
                            skills={skills}
                            setSkills={setSkills}
                        />
                        <div className="lg:col-span-2 flex justify-end pt-4">
                            <button
                                onClick={handleSave}
                                disabled={isSaving}
                                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl transition shadow-lg shadow-blue-600/30 flex items-center gap-2"
                            >
                                {isSaving
                                    ? 'Enregistrement...'
                                    : 'Enregistrer les modifications'}
                            </button>
                        </div>
                    </div>
                </SectionWrapper>
            </main>
            <Footer />
        </div>
    );
}