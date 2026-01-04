import { motion } from "framer-motion";
import { Sparkles, Smartphone, ScanFace, Dumbbell, Users, PartyPopper, Settings } from "lucide-react";

const newsItems = [
  { icon: Sparkles, title: "Novos Planos", description: "Opções flexíveis para todos os perfis" },
  { icon: Settings, title: "Sistema + Completo", description: "Gestão moderna e integrada" },
  { icon: Smartphone, title: "App Aluno (Exclusivo)", description: "Acompanhe treinos e evolução" },
  { icon: ScanFace, title: "Catraca Facial", description: "Tecnologia de acesso por reconhecimento" },
  { icon: Dumbbell, title: "Novos Equipamentos", description: "Última geração para seu treino" },
  { icon: Users, title: "Nova Turma Funcional", description: "Mais horários disponíveis" },
  { icon: PartyPopper, title: "11 Anos MaisVida", description: "Comemorando com você!" },
];

const News2026 = () => {
  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-black via-maisvida-dark to-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-maisvida-green rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-maisvida-green rounded-full blur-[120px]" />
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
            🎉 NOVIDADES 2026
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            O Futuro da <span className="text-maisvida-green">MaisVida</span> Chegou
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Estamos evoluindo para oferecer a melhor experiência fitness para você
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {newsItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-gray-800 hover:border-maisvida-green/50 rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-maisvida-green/10"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-maisvida-green/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-maisvida-green/30 transition-colors">
                  <item.icon className="w-7 h-7 text-maisvida-green" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://wa.me/558892918463"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-maisvida-green hover:bg-maisvida-green/90 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 hover:scale-105 shadow-lg shadow-maisvida-green/30"
          >
            Matricule-se Já
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default News2026;
