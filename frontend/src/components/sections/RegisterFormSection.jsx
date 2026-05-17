import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import { FaLinkedin } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";

export default function RegisterFormSection() {
  const navigate = useNavigate();

  // Etat du formulaire
  const [formData, setFormData] = useState({
    surname: '',
    lastName: '',
    age: '',
    gender: '',
    status: '',
    email: '',
    password: '',
    confirmPassword: '',
    diplomas: '',
    isCandidate: true,
    isRecruiter: false,
    acceptCGU: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Mise à jour des champs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Validation + inscription
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError('Les mots de passe ne correspondent pas');
    }

    if (!formData.acceptCGU) {
      return setError('Vous devez accepter les CGU pour continuer');
    }

    setLoading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          surname: formData.surname,
          name: formData.lastName,
          email: formData.email,
          password: formData.password,
          age: formData.age,
          gender: formData.gender,
          status: formData.status,
          diplomas: formData.diplomas,
          role: formData.isRecruiter ? 'recruiter' : 'candidate',
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.msg || "Erreur lors de l'inscription");
        return;
      }

      // Redirection vers login après succès
      navigate('/login');

    } catch (err) {
      setError("Erreur de connexion à l'API");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -35 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-2xl"
    >
      {/* En-tête */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white mb-2">
          Crée ton compte
        </h1>

        <p className="text-gray-300">
          Rejoins notre communauté et trouve l'opportunité qui te correspond
        </p>
      </motion.div>

      {/* Toggle */}
      <div className="flex gap-4 mb-8">
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() =>
            setFormData((prev) => ({
              ...prev,
              isCandidate: true,
              isRecruiter: false,
            }))
          }
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition ${
            formData.isCandidate
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-white/10 text-gray-300 hover:bg-white/20'
          }`}
        >
          Je cherche un emploi/stage
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          onClick={() =>
            setFormData((prev) => ({
              ...prev,
              isCandidate: false,
              isRecruiter: true,
            }))
          }
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition ${
            formData.isRecruiter
              ? 'bg-purple-600 text-white shadow-lg'
              : 'bg-white/10 text-gray-300 hover:bg-white/20'
          }`}
        >
          Je recrute / cherche associé
        </motion.button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-4">

          {/* Prénom / Nom */}
          <div className="grid grid-cols-2 gap-4">
            <motion.input
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              type="text"
              name="surname"
              placeholder="Prénom"
              value={formData.surname}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <motion.input
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              type="text"
              name="lastName"
              placeholder="Nom"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Âge / Genre */}
          <div className="grid grid-cols-2 gap-4">
            <motion.input
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              type="number"
              name="age"
              placeholder="Âge"
              value={formData.age}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <motion.select
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85 }}
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="" className="bg-gray-800">
                Genre
              </option>

              <option value="male" className="bg-gray-800">
                Homme
              </option>

              <option value="female" className="bg-gray-800">
                Femme
              </option>

              <option value="other" className="bg-gray-800">
                Autre
              </option>
            </motion.select>
          </div>

          {/* Statut */}
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="" className="bg-gray-800">
              Statut
            </option>

            <option value="student" className="bg-gray-800">
              Étudiant
            </option>

            <option value="job-seeker" className="bg-gray-800">
              En recherche
            </option>

            <option value="employed" className="bg-gray-800">
              En poste
            </option>

            <option value="freelance" className="bg-gray-800">
              Freelance
            </option>

            <option value="recruiter" className="bg-gray-800">
              Recruteur
            </option>
          </select>

          {/* Email */}
          <motion.input
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            type="email"
            name="email"
            placeholder="Adresse e-mail"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Passwords */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <motion.input
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3 }}
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Mot de passe"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
              />

              <motion.button
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                onChange={handleChange}
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5"
              >
                {showPassword ? <FaRegEye size = {25}/> :<FaRegEyeSlash size = {25}/> }
              </motion.button>
            </div>

            <motion.input
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              type={showPassword ? 'text' : 'password'}
              name="confirmPassword"
              placeholder="Confirmer"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Diplômes */}
          <motion.input
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7 }}
            type="text"
            name="diplomas"
            placeholder="Diplôme(s)"
            value={formData.diplomas}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* CGU */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9 }}
            className="flex items-start gap-3 pt-2"
          >
            <input
              type="checkbox"
              name="acceptCGU"
              checked={formData.acceptCGU}
              onChange={handleChange}
              id="cgu"
              className="mt-1 w-4 h-4 rounded border-white/20 bg-white/5 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />

            <label
              htmlFor="cgu"
              className="text-sm text-gray-300 cursor-pointer"
            >
              J'accepte les{' '}
              <a href="#" className="text-blue-400 hover:underline">
                CGU
              </a>{' '}
              et la{' '}
              <a href="#" className="text-blue-400 hover:underline">
                Politique de confidentialité
              </a>
            </label>
          </motion.div>

          {/* Erreur */}
          {error && (
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-red-400 bg-red-900/20 p-3 rounded-lg border border-red-500/30"
            >
              {error}
            </motion.p>
          )}

          {/* Submit */}
          <motion.button
            whileHover={{ scale: loading ? 1 : 1.03 }}
            whileTap={{ scale: loading ? 1 : 0.97 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-semibold rounded-xl transition shadow-lg disabled:opacity-50"
          >
            {loading ? 'Inscription...' : "S'inscrire"}
          </motion.button>
        </div>
      </form>

      {/* Séparateur */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/20"></div>
        </div>

        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-transparent text-gray-400">
            ou
          </span>
        </div>
      </div>

      {/* Social Login */}
      <div className="space-y-3">
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/20 rounded-xl text-white font-medium transition flex items-center justify-center gap-3"
        >
          <FcGoogle size = {25}/>
          S'inscrire avec Google
        </motion.button>

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/20 rounded-xl text-white font-medium transition flex items-center justify-center gap-3"
        >
          <FaLinkedin size = {25}/>
          S'inscrire avec LinkedIn
        </motion.button>
      </div>

      {/* Footer */}
      <p className="mt-6 text-center text-sm text-gray-300">
        Déjà un compte ?{' '}
        <a
          href="/login"
          className="text-blue-400 hover:text-blue-300 font-semibold underline"
        >
          Se connecter
        </a>
      </p>
    </motion.div>
  );
}