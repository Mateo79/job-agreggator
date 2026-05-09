import { motion, AnimatePresence } from 'framer-motion';

export default function ProfileDropdown({ isOpen, onClose, onNavigate, onLogout }) {
    if (!isOpen) return null;

    return (
        // Overlay cliquable pour fermer le menu
        <div className="fixed inset-0 z-50" onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onClick={(e) => e.stopPropagation()}
                className="absolute right-4 top-14 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2"
            >
                <button
                    onClick={() => { onNavigate?.('settings'); onClose?.(); }}
                    className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition"
                >
                    <span className="text-lg">⚙️</span>
                    Paramètres
                </button>

                <button
                    onClick={() => { onLogout?.(); onClose?.(); }}
                    className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition"
                >
                    <span className="text-lg">🚪</span>
                    Déconnexion
                </button>
            </motion.div>
        </div>
    );
}
