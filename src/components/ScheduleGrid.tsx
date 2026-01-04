import { motion } from "framer-motion";
import { Clock, User, Sun, Sunset, Moon, Calendar } from "lucide-react";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const personalSchedule = {
  weekday: [
    {
      period: "Manhã",
      icon: Sun,
      color: "from-yellow-500/20 to-orange-500/10",
      borderColor: "border-yellow-500/40",
      iconColor: "text-yellow-500",
      slots: [
        { time: "05:00 às 07:00", personal: "Personal Vini" },
        { time: "07:00 às 10:00", personal: "Personal Diego" },
      ],
    },
    {
      period: "Tarde",
      icon: Sunset,
      color: "from-orange-500/20 to-red-500/10",
      borderColor: "border-orange-500/40",
      iconColor: "text-orange-500",
      slots: [
        { time: "15:00 às 17:00", personal: "Personal Vini" },
        { time: "17:00 às 18:00", personal: "Personal Diego" },
      ],
    },
    {
      period: "Noite",
      icon: Moon,
      color: "from-blue-500/20 to-purple-500/10",
      borderColor: "border-blue-500/40",
      iconColor: "text-blue-400",
      slots: [
        { time: "18:00 às 19:00", personal: "Personal Diego" },
        { time: "19:00 às 21:00", personal: "Personal Dudu" },
      ],
    },
  ],
  saturday: {
    period: "Sábado",
    icon: Calendar,
    color: "from-green-500/20 to-emerald-500/10",
    borderColor: "border-green-500/40",
    iconColor: "text-green-500",
    slots: [{ time: "06:00 às 10:00", personal: "Personal Vini" }],
  },
};

const funcionalSchedule = [
  {
    days: "Terça e Quinta",
    time: "20:30 às 21:00",
    personal: "Personal Diego",
    color: "from-maisvida-green/20 to-maisvida-green/5",
    borderColor: "border-maisvida-green/40",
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
  const [activeTab, setActiveTab] = useState("personal");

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
          <span className="inline-block px-4 py-2 bg-maisvida-green/20 border border-maisvida-green/30 rounded-full text-maisvida-green text-sm font-semibold mb-4">
            📅 HORÁRIOS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Grade de <span className="text-maisvida-green">Horários</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Confira os horários dos nossos personais e turmas de treinamento
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-black/50 border border-white/10 p-1 rounded-xl">
            <TabsTrigger
              value="personal"
              className="data-[state=active]:bg-maisvida-green data-[state=active]:text-white text-gray-400 rounded-lg py-3 font-semibold transition-all"
            >
              <User className="w-4 h-4 mr-2" />
              Personais
            </TabsTrigger>
            <TabsTrigger
              value="funcional"
              className="data-[state=active]:bg-maisvida-green data-[state=active]:text-white text-gray-400 rounded-lg py-3 font-semibold transition-all"
            >
              <Clock className="w-4 h-4 mr-2" />
              Funcional / Circuito
            </TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-8">
            {/* Weekday Schedule */}
            <div>
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-maisvida-green" />
                Segunda a Sexta
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {personalSchedule.weekday.map((period, index) => (
                  <motion.div
                    key={period.period}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`bg-gradient-to-br ${period.color} border ${period.borderColor} rounded-2xl p-6 backdrop-blur-sm`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 bg-black/30 rounded-xl flex items-center justify-center`}>
                        <period.icon className={`w-6 h-6 ${period.iconColor}`} />
                      </div>
                      <h4 className="text-lg font-bold text-white">{period.period}</h4>
                    </div>

                    <div className="space-y-3">
                      {period.slots.map((slot, slotIndex) => (
                        <div key={slotIndex} className="bg-black/30 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-400 text-sm">Horário</span>
                            <span className="text-white font-bold text-sm">{slot.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-maisvida-green" />
                            <span className="text-white text-sm">{slot.personal}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Saturday Schedule */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-green-500" />
                Sábado
              </h3>
              <div className="max-w-md">
                <div
                  className={`bg-gradient-to-br ${personalSchedule.saturday.color} border ${personalSchedule.saturday.borderColor} rounded-2xl p-6 backdrop-blur-sm`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-black/30 rounded-xl flex items-center justify-center">
                      <personalSchedule.saturday.icon className={`w-6 h-6 ${personalSchedule.saturday.iconColor}`} />
                    </div>
                    <h4 className="text-lg font-bold text-white">{personalSchedule.saturday.period}</h4>
                  </div>

                  <div className="bg-black/30 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400 text-sm">Horário</span>
                      <span className="text-white font-bold">{personalSchedule.saturday.slots[0].time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-maisvida-green" />
                      <span className="text-white">{personalSchedule.saturday.slots[0].personal}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="funcional">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {funcionalSchedule.map((schedule, index) => (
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
                      <div className="w-12 h-12 bg-maisvida-green/20 rounded-xl flex items-center justify-center">
                        <Clock className="w-6 h-6 text-maisvida-green" />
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
                        <User className="w-5 h-5 text-maisvida-green" />
                        <span className="text-white font-medium">{schedule.personal}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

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
            className="inline-flex items-center gap-2 bg-transparent border-2 border-maisvida-green text-maisvida-green hover:bg-maisvida-green hover:text-white font-bold py-3 px-6 rounded-full transition-all duration-300"
          >
            Agende sua Aula Experimental
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ScheduleGrid;
