import { motion } from 'framer-motion';
import { IoSettingsOutline } from "react-icons/io5";
import { CiLogout } from "react-icons/ci";

export default function ProfileDropdown({
    isOpen,
    onClose,
    onNavigate,
    onLogout
}) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50"
            onClick={onClose}
        >
            <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onClick={(e) => e.stopPropagation()}
                className="absolute right-4 top-14 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2"
            >
                <button
                    onClick={() => {
                        onNavigate?.('settings');
                        onClose?.();
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition"
                    aria-label='Bouton setting'
                >
                    <IoSettingsOutline size={25} />
                    Paramètres
                </button>

                <button
                    onClick={() => {
                        onLogout?.();
                        onClose?.();
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition"
                    aria-label='Bouton logout'
                >
                    <CiLogout size={25} />
                    Déconnexion
                </button>
            </motion.div>
        </div>
    );
}