import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Quais os tipos de acomodações disponíveis?",
    answer: "Oferecemos suítes individuais (standard e luxo) e suítes duplas. Todas são adaptadas conforme normas da ANVISA, com campainhas de emergência, banheiro acessível e piso antiderrapante."
  },
  {
    question: "O residencial aceita idosos acamados ou com Alzheimer?",
    answer: "Sim. Somos especializados em alta complexidade. Nossa equipe multidisciplinar está preparada para cuidar de residentes com diferentes graus de dependência, incluindo Alzheimer, Parkinson e pós-operatório."
  },
  {
    question: "Como funcionam as visitas?",
    answer: "Acreditamos que a presença da família é fundamental. As visitas são liberadas diariamente das 09:00 às 17:00. Para outros horários, basta alinhar com a coordenação."
  },
  {
    question: "O que está incluso na mensalidade?",
    answer: "Nossos planos incluem: hospedagem, 6 refeições diárias, enfermagem 24h, visita médica semanal, lavanderia (roupas pessoais e de cama), limpeza diária e atividades recreativas."
  },
  {
    question: "Posso levar móveis pessoais?",
    answer: "Com certeza! Incentivamos que o residente traga pequenos móveis, quadros e objetos pessoais para que o quarto tenha a sua identidade e se sinta realmente em casa."
  }
];

export const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 bg-white w-full">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-bento-blue mb-4">Dúvidas Frequentes</h2>
          <p className="text-stone-600">Esclareça os principais pontos sobre nossa estrutura e funcionamento.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-stone-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 bg-stone-50 hover:bg-white transition-colors text-left"
              >
                <span className="font-serif font-bold text-lg text-bento-blue">{faq.question}</span>
                {activeIndex === idx ? (
                  <Minus className="text-bento-teal shrink-0" />
                ) : (
                  <Plus className="text-stone-400 shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {activeIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 bg-stone-50 border-t border-stone-100 text-stone-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};