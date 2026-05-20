import { useState } from 'react';

export default function ForgotPasswordFormSection() {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // backend
    };

    return (
        <div className="max-w-md w-full p-8 bg-white rounded-2xl shadow-lg border">
            <h2 className="text-2xl font-bold mb-2">Mot de passe oublié ?</h2>
            <p className="text-gray-500 mb-6">Entrez votre email pour recevoir un lien de réinitialisation.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="email"
                    required
                    placeholder="votre@email.com"
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
                >
                    Envoyer le lien
                </button>
            </form>
            <p className="mt-4 text-center text-sm text-gray-500">
                <a href="/login" className="text-blue-600 hover:underline">Retour à la connexion</a>
            </p>
        </div>
    );
}
