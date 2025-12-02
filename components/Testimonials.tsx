import React from 'react';
import { Quote, Star } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    name: "Maria Helena Souza",
    relation: "Filha de residente",
    quote: "A equipe do Bento Care devolveu o sorriso para o meu pai. O carinho que as enfermeiras têm com ele é emocionante. Sinto que ele está em família.",
    image: "https://randomuser.me/api/portraits/women/66.jpg"
  },
  {
    name: "Sr. Antônio Carlos",
    relation: "Residente há 3 anos",
    quote: "No começo eu não queria vir, mas hoje não quero sair. Aqui tenho amigos, jogo meu dominó e a comida é deliciosa. Me sinto protegido.",
    image: "https://randomuser.me/api/portraits/men/44.jpg"
  },
  {
    name: "Dra. Juliana Paiva",
    relation: "Geriatra parceira",
    quote: "Recomendo o Residencial Bento Care pela excelência técnica. Eles seguem protocolos rigorosos sem perder a humanização do atendimento.",
    image: "https://randomuser.me/api/portraits/women/23.jpg"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-28 bg-bento-blue text-white relative overflow-hidden w-full">
        {/* Decorative background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
            <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
            </svg>
        </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif mb-4">O que dizem as famílias</h2>
          <div className="h-1 w-24 bg-bento-red mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
              <div className="flex gap-1 mb-4 text-yellow-400">
                <Star fill="currentColor" size={16} />
                <Star fill="currentColor" size={16} />
                <Star fill="currentColor" size={16} />
                <Star fill="currentColor" size={16} />
                <Star fill="currentColor" size={16} />
              </div>
              <p className="text-stone-200 text-lg mb-8 italic leading-relaxed font-light">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full border-2 border-bento-teal object-cover" />
                <div>
                  <h4 className="font-bold text-white font-serif text-lg">{t.name}</h4>
                  <p className="text-bento-teal text-sm uppercase tracking-wide">{t.relation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};