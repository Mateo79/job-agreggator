import { useState } from 'react';

export default function ResetPasswordFormSection({ token, onSuccess }) {
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (password !== confirm) {
            return setStatus('Les mots de passe ne correspondent pas');
        }
        if (password.length < 8) {
            return setStatus('8 caractères minimum requis');
        }

        setStatus('');
        onSuccess();
    };

    return (
        <div className="max-w-md w-full p-8 bg-white rounded-2xl shadow-lg border">
            <h2 className="text-2xl font-bold mb-6">Nouveau mot de passe</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="password"
                    required
                    placeholder="Nouveau mot de passe"
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <input
                    type="password"
                    required
                    placeholder="Confirmer le mot de passe"
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                />
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
                >
                    Réinitialiser
                </button>
                {status && <p className="text-red-500 text-sm text-center">{status}</p>}
            </form>
        </div>
    );
}
