import { motion } from "framer-motion";
import { Clock, User } from "lucide-react";

const scheduleData = [
  {
    days: "Terça e Quinta",
    time: "20:30 às 21:00",
    personal: "Personal Diego",
    color: "from-maisvida-red/20 to-maisvida-red/5",
    borderColor: "border-maisvida-red/40",
  },
  {
    days: "Segunda, Quarta e Sexta",
    time: "20:30 às 21:00",
    personal: "Personal Matheus",
    color: "from-orange-500/20 to-orange-500/5",
    borderColor: "border-orange-500/40",
  },
];

const ScheduleGrid = () => {
  return (
    <section id="horarios" className="py-20 px-4 bg-gradient-to-b from-maisvida-dark via-black to-maisvida-dark relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-maisvida-red/20 border border-maisvida-red/30 rounded-full text-maisvida-red text-sm font-semibold mb-4">
            📅 HORÁRIOS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Grade de <span className="text-maisvida-red">Funcional / Circuito</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Confira os horários das turmas de Treinamento Funcional e Circuito Intervalado
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {scheduleData.map((schedule, index) => (
            <motion.div
              key={schedule.days}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`bg-gradient-to-br ${schedule.color} border ${schedule.borderColor} rounded-2xl p-6 md:p-8 backdrop-blur-sm`}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-maisvida-red/20 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-maisvida-red" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{schedule.days}</h3>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <div className="bg-black/30 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">Horário</span>
                      <span className="text-white font-bold text-lg">{schedule.time}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-black/30 rounded-xl p-4">
                    <User className="w-5 h-5 text-maisvida-red" />
                    <span className="text-white font-medium">{schedule.personal}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href="https://wa.me/5538999290681"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-transparent border-2 border-maisvida-red text-maisvida-red hover:bg-maisvida-red hover:text-white font-bold py-3 px-6 rounded-full transition-all duration-300"
          >
            Agende sua Aula Experimental
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ScheduleGrid;
