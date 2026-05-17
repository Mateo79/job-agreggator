import { motion } from 'framer-motion';

export default function SettingsFilterPrefsSection({
  locations,
  setLocations,
  minSalary,
  setMinSalary
}) {

  const toggleLocation = (city) => {
    setLocations(prev =>
      prev.includes(city)
        ? prev.filter(c => c !== city)
        : [...prev, city]
    );
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-4">
        Filtres de recherche
      </h3>
      <p className="text-sm text-gray-500 mb-4">
        Définis tes préférences géographiques et salariales.
      </p>
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Localisations
        </label>
        <div className="flex flex-wrap gap-2">
          {[
            'Paris',
            'Lyon',
            'Bordeaux',
            'Remote',
            'Lille',
            'Strasbourg',
            'Ajaccio',
            'Autre'
          ].map((city, i) => (
            <motion.button
              key={city}
              type="button"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.12 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => toggleLocation(city)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
                locations.includes(city)
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {city}
            </motion.button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Salaire minimum (k€/an)
        </label>
        <motion.input
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          type="range"
          min="0"
          max="80"
          value={minSalary}
          onChange={(e) =>
            setMinSalary(Number(e.target.value))
          }
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>0k€</span>
          <span className="text-blue-600 font-medium">
            {minSalary}k€
          </span>
          <span>80k€</span>
        </div>
      </div>
    </div>
  );
}