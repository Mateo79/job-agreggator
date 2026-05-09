import { motion } from 'framer-motion';

export default function LoginHeroSection() {
  return (
    <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 items-center justify-center p-12 relative overflow-hidden">
      
      {/* Bulles floues en arrière-plan */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 text-white max-w-lg">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-2xl font-bold">Git Your Job</span>
          </div>
          <h1 className="text-4xl font-bold mb-4 leading-tight">Trouvez le job tech de vos rêves</h1>
          <p className="text-blue-100 text-lg mb-8">Rejoignez des milliers de développeurs qui ont déjà trouvé leur place.</p>
        </div>

        {/* Stats qui arrivent en décalé */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
          >
            <div className="text-3xl font-bold">500+</div>
            <div className="text-blue-100 text-sm">Offres disponibles</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
          >
            <div className="text-3xl font-bold">98%</div>
            <div className="text-blue-100 text-sm">Taux de réponse</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
