import React from 'react';
import { motion } from 'framer-motion';
import { FacilityImage } from '../types';

const images: FacilityImage[] = [
  { url: "https://images.unsplash.com/photo-1512918760513-95f6b2b0ca5d?q=80&w=1000&auto=format&fit=crop", caption: "Suítes Aconchegantes" },
  { url: "https://images.unsplash.com/photo-1564078516393-cf04bd966897?q=80&w=1000&auto=format&fit=crop", caption: "Sala de Estar" },
  { url: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?q=80&w=1000&auto=format&fit=crop", caption: "Refeições Balanceadas" },
  { url: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?q=80&w=1000&auto=format&fit=crop", caption: "Sala de Fisioterapia" },
  { url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop", caption: "Atividades em Grupo" },
  { url: "https://images.unsplash.com/photo-1416879115539-59264158029a?q=80&w=1000&auto=format&fit=crop", caption: "Jardim & Solário" },
];

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-28 bg-white w-full">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <span className="text-bento-teal font-bold tracking-wider uppercase text-sm">Nossa Estrutura</span>
            <h2 className="text-4xl md:text-5xl font-serif text-bento-blue mt-2">Um ambiente pensado para a vida</h2>
          </div>
          <div className="hidden md:block">
             <p className="text-stone-500 italic text-right border-l-4 border-bento-red pl-4">"Cada detalhe foi planejado para <br/>segurança e acolhimento."</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[250px] gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-2xl group shadow-md ${
                i === 0 || i === 4 ? "md:col-span-2" : ""
              }`}
            >
              <img 
                src={img.url} 
                alt={img.caption} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bento-blue/80 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-serif text-xl font-bold">{img.caption}</p>
                <div className="h-1 w-12 bg-bento-teal mt-2 rounded-full"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};