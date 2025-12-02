import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, ArrowRight, X, BookOpen } from 'lucide-react';
import { BlogPost } from '../types';
import { Button } from './Button';

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "A Importância da Socialização na Terceira Idade",
    category: "Bem-estar Mental",
    date: "12 Mar, 2024",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1576765974102-b756026ecee3?q=80&w=1000&auto=format&fit=crop",
    excerpt: "Manter laços sociais ativos é fundamental para prevenir a depressão e doenças cognitivas. Descubra como nossa rotina favorece isso.",
    content: `
      <p class="mb-4">O isolamento social é um dos maiores riscos para a saúde dos idosos. Estudos recentes mostram que a solidão pode ser tão prejudicial à saúde quanto fumar 15 cigarros por dia. No Residencial Bento Care, a socialização não é apenas um passatempo, é parte do tratamento.</p>
      
      <h3 class="text-xl font-bold text-bento-blue mb-2">Benefícios Cognitivos</h3>
      <p class="mb-4">Conversar, jogar e interagir estimula o cérebro. Nossas atividades em grupo, como o bingo semanal e as sessões de musicoterapia, mantêm a mente ativa e ajudam a criar novas conexões neurais.</p>

      <h3 class="text-xl font-bold text-bento-blue mb-2">Senso de Pertencimento</h3>
      <p>Fazer parte de uma comunidade renova o propósito de vida. Aqui, os aniversários são celebrados em conjunto e as amizades florescem, criando um ambiente onde todos se sentem importantes e acolhidos.</p>
    `
  },
  {
    id: 2,
    title: "Nutrição e Longevidade: O que priorizar no prato?",
    category: "Saúde Física",
    date: "08 Fev, 2024",
    readTime: "4 min",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1000&auto=format&fit=crop",
    excerpt: "Com o avanço da idade, as necessidades nutricionais mudam. Saiba quais alimentos não podem faltar para garantir vitalidade.",
    content: `
      <p class="mb-4">A alimentação é o combustível do corpo, e na terceira idade, a qualidade desse combustível importa mais do que nunca. A perda de massa muscular (sarcopenia) e a menor absorção de vitaminas exigem um cardápio estratégico.</p>
      
      <h3 class="text-xl font-bold text-bento-blue mb-2">Proteínas são Essenciais</h3>
      <p class="mb-4">Para manter a força e o equilíbrio, priorizamos proteínas magras em todas as refeições. Ovos, peixes e carnes brancas são fundamentais para a manutenção muscular.</p>

      <h3 class="text-xl font-bold text-bento-blue mb-2">Hidratação: O Desafio Invisível</h3>
      <p>Idosos tendem a sentir menos sede, o que aumenta o risco de desidratação. Nossa equipe de nutrição cria sucos e chás saborosos para garantir a ingestão hídrica ao longo do dia de forma prazerosa.</p>
    `
  },
  {
    id: 3,
    title: "Musicoterapia: O Poder da Música na Memória",
    category: "Terapias",
    date: "25 Jan, 2024",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1459749411177-0473ef716175?q=80&w=1000&auto=format&fit=crop",
    excerpt: "Como canções antigas podem desbloquear memórias e trazer conforto emocional para pacientes com Alzheimer.",
    content: `
      <p class="mb-4">A música tem o poder único de acessar áreas do cérebro que outras formas de comunicação não alcançam, especialmente em casos de demência e Alzheimer. É comum vermos residentes que pouco falam cantarem letras inteiras de músicas da juventude.</p>
      
      <h3 class="text-xl font-bold text-bento-blue mb-2">Redução da Ansiedade</h3>
      <p class="mb-4">Sessões de música acalmam a agitação comum no fim da tarde (síndrome do pôr do sol). O ritmo suave ajuda a regular a respiração e os batimentos cardíacos.</p>

      <h3 class="text-xl font-bold text-bento-blue mb-2">Conexão Emocional</h3>
      <p>A música traz de volta a identidade. Ao ouvir uma canção de seu casamento ou da infância, o residente se reconecta com sua história e sente-se validado e feliz.</p>
    `
  }
];

export const Blog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-28 bg-stone-50 w-full">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <span className="text-bento-teal font-bold tracking-widest uppercase text-xs flex items-center gap-2">
              <BookOpen size={14} />
              Bento Care Blog
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-bento-blue mt-2">Dicas de saúde e bem-estar</h2>
          </div>
          <div className="hidden md:block">
             <Button variant="outline" className="border-bento-blue text-bento-blue hover:bg-bento-blue hover:text-white">
                Ver todos os artigos
             </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer flex flex-col h-full"
              onClick={() => setSelectedPost(post)}
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-bento-teal uppercase tracking-wide">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-stone-400 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={12} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                
                <h3 className="font-serif font-bold text-xl text-bento-blue mb-3 group-hover:text-bento-teal transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-stone-600 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center text-bento-teal font-bold text-sm group/btn mt-auto">
                  Ler artigo completo 
                  <ArrowRight size={16} className="ml-2 transition-transform group-hover/btn:translate-x-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Post Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 z-10 bg-white/80 p-2 rounded-full hover:bg-stone-100 transition-colors"
              >
                <X size={24} className="text-stone-600" />
              </button>

              <div className="h-64 md:h-80 w-full relative">
                 <img 
                  src={selectedPost.image} 
                  alt={selectedPost.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white">
                   <span className="bg-bento-teal px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-3 inline-block">
                    {selectedPost.category}
                   </span>
                   <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">{selectedPost.title}</h2>
                </div>
              </div>

              <div className="p-6 md:p-10">
                <div className="flex items-center gap-6 text-sm text-stone-500 mb-8 border-b border-stone-100 pb-6">
                    <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-bento-teal" />
                        {selectedPost.date}
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock size={16} className="text-bento-teal" />
                        {selectedPost.readTime} de leitura
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-bento-blue text-white flex items-center justify-center text-[10px] font-bold">BC</span>
                        Equipe Bento Care
                    </div>
                </div>

                <div 
                  className="prose prose-stone prose-lg max-w-none prose-headings:font-serif prose-headings:text-bento-blue prose-a:text-bento-teal"
                  dangerouslySetInnerHTML={{ __html: selectedPost.content }}
                />

                <div className="mt-10 pt-6 border-t border-stone-100 flex justify-between items-center">
                   <p className="font-serif italic text-stone-500">Gostou deste artigo? Compartilhe conhecimento.</p>
                   <Button onClick={() => setSelectedPost(null)}>Fechar Leitura</Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};