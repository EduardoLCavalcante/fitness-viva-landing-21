import { motion } from "framer-motion";
import { Heart, Handshake, MessageCircle } from "lucide-react";

const partnerLogos = [
  { name: "ScaFIT", logo: "/sca-fit-novo.jpeg" },
  { name: "Vida Circular", logo: "/logo_vida_circular_preto.png" },
];

const PartnersSection = () => {
  return (
    <section id="parceiros" className="py-20 px-4 bg-gradient-to-b from-black via-maisvida-dark to-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-maisvida-green rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-green-500 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-maisvida-green/20 border border-maisvida-green/30 rounded-full text-maisvida-green text-sm font-semibold mb-4">
            🤝 PARCEIROS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Nossos <span className="text-maisvida-green">Parceiros</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Empresas que confiam e apoiam a MaisVida Academia
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Partners Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-maisvida-green/20 rounded-xl flex items-center justify-center">
                <Handshake className="w-6 h-6 text-maisvida-green" />
              </div>
              <h3 className="text-xl font-bold text-white">Parceiros Oficiais</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {partnerLogos.map((partner, index) => (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-4 flex items-center justify-center h-24 hover:scale-105 transition-transform duration-300"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-16 max-w-full object-contain"
                  />
                </motion.div>
              ))}

              {/* Placeholder for more partners */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-white/10 border-2 border-dashed border-white/20 rounded-xl p-4 flex items-center justify-center h-24"
              >
                <span className="text-gray-500 text-sm text-center">Sua marca aqui</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="bg-white/10 border-2 border-dashed border-white/20 rounded-xl p-4 flex items-center justify-center h-24"
              >
                <span className="text-gray-500 text-sm text-center">Sua marca aqui</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Advertisement Banner */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-white/10 rounded-2xl p-8 overflow-hidden"
          >
            {/* Tech background effect */}
            <div className="absolute inset-0">
              <div className="absolute top-0 left-0 w-full h-full opacity-20">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="heartbeat" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#22c55e" />
                      <stop offset="50%" stopColor="#22c55e" />
                      <stop offset="100%" stopColor="#22c55e" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,50 L20,50 L25,30 L30,70 L35,40 L40,60 L45,50 L100,50"
                    fill="none"
                    stroke="url(#heartbeat)"
                    strokeWidth="0.5"
                    className="animate-pulse"
                  />
                </svg>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10">
                <Heart className="w-48 h-48 text-maisvida-green" fill="currentColor" />
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full min-h-[280px] text-center">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-6"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-maisvida-green rounded-full flex items-center justify-center">
                  <Heart className="w-10 h-10 text-white" fill="currentColor" />
                </div>
              </motion.div>

              <h3 className="text-2xl md:text-3xl font-bold text-yellow-400 mb-4">
                Divulgue sua marca aqui!
              </h3>
              <p className="text-gray-400 mb-6 max-w-xs">
                Alcance milhares de pessoas e fortaleça sua marca junto à comunidade MaisVida
              </p>

              <a
                href="https://wa.me/5538999290681?text=Olá! Tenho interesse em ser parceiro da MaisVida Academia."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-maisvida-green hover:bg-maisvida-green/90 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" />
                Seja um Parceiro
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
