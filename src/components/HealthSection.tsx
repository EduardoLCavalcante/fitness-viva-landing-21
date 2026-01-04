import { motion } from "framer-motion";
import { Heart, Droplets, Activity, ClipboardCheck, MessageCircle } from "lucide-react";

const exams = [
  { icon: Droplets, title: "Hemograma Completo", description: "Avaliação geral do sangue" },
  { icon: Activity, title: "Hemoglobina Glicada", description: "Controle de glicose" },
  { icon: Heart, title: "Colesterol e Triglicerídeos", description: "Perfil lipídico completo" },
  { icon: ClipboardCheck, title: "Avaliação Física", description: "Agende na recepção" },
];

const HealthSection = () => {
  return (
    <section id="plans" className="py-20 px-4 bg-gradient-to-b from-black to-maisvida-dark relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/80 to-maisvida-dark z-10" />
      </div>

      <div className="container mx-auto relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-sm font-semibold mb-4">
            ❤️ SAÚDE E BEM-ESTAR
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Fique em Dia com sua <span className="text-maisvida-green">Saúde</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Exames periódicos recomendados pela academia para acompanhar sua evolução
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {exams.map((exam, index) => (
              <motion.div
                key={exam.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-gradient-to-br from-gray-900/90 to-gray-900/50 border border-gray-800 hover:border-green-500/50 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/10"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-maisvida-green/20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <exam.icon className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{exam.title}</h3>
                  <p className="text-gray-400 text-sm">{exam.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 bg-gradient-to-r from-maisvida-green/20 to-green-500/20 border border-maisvida-green/30 rounded-2xl p-6 md:p-8"
          >
            {/* <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                  Cuide da sua saúde com a MaisVida
                </h3>
                <p className="text-gray-400">
                  Agende sua avaliação física na recepção e mantenha seus exames em dia
                </p>
              </div>
              <a
                href="https://wa.me/558892918463"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-maisvida-green hover:bg-maisvida-green/90 text-white font-bold py-4 px-6 rounded-full transition-all duration-300 hover:scale-105 whitespace-nowrap shadow-lg shadow-maisvida-green/30"
              >
                <MessageCircle className="w-5 h-5" />
                Fale no WhatsApp
              </a>
            </div> 
          </motion.div>*/}
        </div>
      </div>
    </section>
  );
};

export default HealthSection;
