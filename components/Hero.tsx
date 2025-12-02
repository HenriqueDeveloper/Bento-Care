import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { Star, ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center bg-bento-blue overflow-hidden pb-10 pt-20">
      
      {/* Background Image with Vignette */}
      <div className="absolute inset-0 z-0">
        <motion.div 
           initial={{ scale: 1.1 }}
           animate={{ scale: 1 }}
           transition={{ duration: 10, ease: "easeOut" }}
           className="w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1555819206-d27c6276859e?q=80&w=2400&auto=format&fit=crop" 
            alt="Idoso sorrindo" 
            className="w-full h-full object-cover object-top opacity-50 mix-blend-overlay saturate-0 md:saturate-50"
          />
        </motion.div>
        {/* Radial gradient to focus center */}
        <div className="absolute inset-0 bg-gradient-to-b from-bento-blue/80 via-bento-blue/50 to-bento-blue/90"></div>
      </div>

      {/* Main Content - Centered & Compact */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center max-w-4xl">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center gap-3 mb-6 bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/20">
            <span className="w-2 h-2 rounded-full bg-bento-teal animate-pulse"></span>
            <span className="text-stone-200 font-bold uppercase tracking-[0.15em] text-[10px] md:text-xs">Residencial Sênior Premium</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1] mb-6 text-white tracking-tight">
            A vida continua <br/>
            <span className="italic font-light text-bento-teal">linda aqui.</span>
          </h1>
          
          <p className="text-lg text-stone-200 mb-10 font-light leading-relaxed max-w-2xl">
            Mais do que um residencial, um ecossistema de afeto e cuidados clínicos de alta complexidade. Proteção, segurança e dignidade para quem você ama.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
            <Button variant="primary" className="h-12 px-8 min-w-[200px] text-base shadow-xl hover:shadow-bento-teal/40">
              Conheça Nossa Casa
            </Button>
            <Button variant="outline" className="h-12 px-8 min-w-[200px] text-base border-white text-white hover:bg-white hover:text-bento-blue">
              Falar com Especialista
            </Button>
          </div>

          {/* Social Proof Compact */}
          <div className="mt-12 flex flex-col items-center gap-2">
             <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border border-bento-blue bg-stone-200 overflow-hidden">
                        <img src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'men' : 'women'}/${40 + i}.jpg`} className="w-full h-full object-cover" />
                    </div>
                ))}
             </div>
             <div className="flex items-center gap-2 text-stone-300 text-xs">
                <div className="flex text-yellow-500"><Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/></div>
                <span>+200 famílias atendidas</span>
             </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Hint */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};