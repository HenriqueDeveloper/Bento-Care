import React from 'react';
import { motion } from 'framer-motion';

const teamMembers = [
  {
    name: "Dr. Ricardo Bento",
    role: "Diretor Médico",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop",
    crm: "CRM 12345"
  },
  {
    name: "Patrícia Lima",
    role: "Head de Enfermagem",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=600&auto=format&fit=crop",
    crm: "COREN 54321"
  },
  {
    name: "Dra. Sofia Martins",
    role: "Fisioterapeuta",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop",
    crm: "CREFITO 9876"
  },
  {
    name: "Carlos Eduardo",
    role: "Nutricionista",
    image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=600&auto=format&fit=crop",
    crm: "CRN 1122"
  }
];

export const Team: React.FC = () => {
  return (
    <section id="team" className="py-28 bg-white relative overflow-hidden w-full">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        <div className="text-center mb-12">
            <span className="text-bento-teal font-bold uppercase tracking-widest text-xs">Corpo Clínico</span>
            <h2 className="text-3xl md:text-4xl font-serif text-bento-blue mt-2">Especialistas em longevidade</h2>
            <div className="h-1 w-12 bg-bento-red mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {teamMembers.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer text-center"
            >
              <div className="relative mb-4 overflow-hidden rounded-xl aspect-[3/4] shadow-md mx-auto max-w-[240px]">
                 <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ease-in-out scale-100 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-bento-blue/10 group-hover:opacity-0 transition-opacity duration-500"></div>
              </div>
              
              <div>
                <h3 className="font-serif font-bold text-lg text-stone-800 group-hover:text-bento-teal transition-colors">{member.name}</h3>
                <p className="text-bento-blue font-medium text-xs mt-1 uppercase tracking-wide">{member.role}</p>
                <p className="text-[10px] text-stone-400 mt-0.5">{member.crm}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};