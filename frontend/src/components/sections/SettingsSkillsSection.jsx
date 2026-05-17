import { motion } from 'framer-motion';

export default function SettingsSkillsSection({
    skills,
    setSkills
}) {

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
                Compétences
            </h3>
            <p className="text-sm text-gray-500 mb-4">
                Sépare les compétences par des virgules.
            </p>
            <motion.textarea
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="React, Next.js, TypeScript, Python..."
                className="w-full h-28 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
            />
        </div>
    );
}