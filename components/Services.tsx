import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, Utensils, Brain, Leaf, BedDouble, Shield, ArrowRight, Activity, Users } from 'lucide-react';

const mainServices = [
  {
    title: "Monitoramento 24h",
    description: "Equipe de enfermagem presente dia e noite, administrando medicações e oferecendo amparo emocional imediato.",
    icon: HeartPulse,
    color: "bg-red-50 text-red-600"
  },
  {
    title: "Gastronomia Afetiva",
    description: "6 refeições diárias personalizadas por nutricionistas, unindo saúde e o prazer da comida caseira.",
    icon: Utensils,
    color: "bg-orange-50 text-orange-600"
  },
  {
    title: "Estímulo Cognitivo",
    description: "Musicoterapia, arteterapia e jogos para prevenção e manutenção da saúde mental e socialização.",
    icon: Brain,
    color: "bg-purple-50 text-purple-600"
  }
];

const features = [
    {icon: Leaf, label: "Jardim Terapêutico"},
    {icon: BedDouble, label: "Suítes Adaptadas"},
    {icon: Shield, label: "Segurança Total"},
    {icon: Activity, label: "Fisioterapia"},
    {icon: Users, label: "Visitas Livres"},
    {icon: ArrowRight, label: "Ver tudo"}
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-28 bg-stone-50 w-full">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Compact Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
           <span className="text-bento-teal font-bold tracking-widest uppercase text-xs">Excelência no Cuidar</span>
           <h2 className="text-3xl md:text-5xl font-serif text-bento-blue mt-3 mb-4">Pilares do nosso acolhimento</h2>
           <p className="text-stone-600 leading-relaxed">
             Unimos a estrutura clínica de um hospital com o conforto e o calor de um verdadeiro lar.
           </p>
        </div>

        {/* Main Services Grid - Compact Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {mainServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-stone-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                 <service.icon size={28} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-bento-blue mb-3">{service.title}</h3>
              <p className="text-stone-600 leading-relaxed text-sm mb-6">
                {service.description}
              </p>
              <a href="#contact" className="inline-flex items-center text-bento-teal font-bold text-sm hover:translate-x-1 transition-transform">
                Saiba mais <ArrowRight size={14} className="ml-1" />
              </a>
            </motion.div>
          ))}
        </div>
        
        {/* Secondary Features Bar */}
        <div className="bg-bento-blue rounded-2xl p-8 shadow-lg">
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {features.map((item, i) => (
                    <div key={i} className="flex flex-col items-center justify-center text-center gap-3 group cursor-pointer">
                        <div className="text-stone-400 group-hover:text-white transition-colors">
                            <item.icon size={24} />
                        </div>
                        <span className="font-sans text-stone-300 text-sm font-medium group-hover:text-white transition-colors">{item.label}</span>
                    </div>
                ))}
             </div>
        </div>

      </div>
    </section>
  );
};