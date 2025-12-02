import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Team } from './components/Team';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import { Blog } from './components/Blog';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-stone-50 overflow-x-hidden font-sans text-stone-800">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* About Section - Full Width Wrapper */}
        <section id="about" className="py-28 bg-stone-50 w-full relative">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
               
               {/* Text Content */}
               <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="lg:w-1/2"
               >
                 <div className="flex items-center gap-3 mb-4">
                    <span className="h-[1px] w-8 bg-bento-teal"></span>
                    <span className="font-serif italic text-xl text-bento-teal">Bem-vindo a nossa casa</span>
                 </div>
                 
                 <h2 className="text-4xl lg:text-5xl font-serif text-bento-blue mb-6 leading-tight">
                   Somos a extensão do <br/> <span className="text-bento-red decoration-2 underline-offset-4">amor</span> da sua família.
                 </h2>
                 
                 <div className="prose text-stone-600 font-light leading-relaxed">
                   <p className="mb-4">
                     O <strong>Bento Care</strong> une a segurança clínica de um hospital com o calor humano de um lar. Acreditamos que o envelhecimento é uma fase de colheita, que merece ser vivida em um ambiente esteticamente agradável e cheio de afeto.
                   </p>
                   <p>
                     Nossa estrutura foi desenhada para promover autonomia com segurança total. Do cheiro do café à tarde aos protocolos médicos rigorosos, tudo aqui tem um propósito: bem-estar.
                   </p>
                 </div>

                 <div className="mt-8 flex gap-12 border-t border-stone-200 pt-6">
                    <div>
                      <span className="block text-3xl font-serif font-bold text-bento-blue">15+</span>
                      <span className="text-xs text-stone-500 uppercase tracking-wider mt-1 block">Anos de Histórias</span>
                    </div>
                    <div>
                      <span className="block text-3xl font-serif font-bold text-bento-blue">100%</span>
                      <span className="text-xs text-stone-500 uppercase tracking-wider mt-1 block">Satisfação Familiar</span>
                    </div>
                 </div>
               </motion.div>

               {/* Image Composition - More Compact */}
               <motion.div 
                 initial={{ opacity: 0, x: 30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="lg:w-1/2 relative h-[500px] w-full"
               >
                  <div className="absolute top-0 right-0 w-4/5 h-4/5 rounded-tl-[80px] rounded-br-[80px] overflow-hidden shadow-xl z-10">
                    <img 
                      src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=1200&auto=format&fit=crop" 
                      alt="Cuidado com carinho" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="absolute bottom-0 left-4 w-1/2 aspect-square rounded-full border-4 border-stone-50 overflow-hidden shadow-lg z-20">
                     <img 
                      src="https://images.unsplash.com/photo-1543332164-6e82f355badc?q=80&w=800&auto=format&fit=crop" 
                      alt="Detalhes" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="absolute top-10 right-10 z-0">
                     <Quote size={80} className="text-bento-sand opacity-50" />
                  </div>
               </motion.div>
            </div>
          </div>
        </section>

        <Services />
        <Gallery />
        <Team />
        
        {/* Quote Divider */}
        <section className="py-24 bg-bento-blue text-white text-center px-6 w-full">
           <div className="container mx-auto max-w-3xl">
              <Quote className="mx-auto text-bento-teal mb-4 w-8 h-8" />
              <p className="text-2xl md:text-3xl font-serif italic leading-relaxed">
                "Aqui descobri que o cuidado vai muito além do remédio na hora certa. É sobre o abraço, a escuta e o respeito."
              </p>
              <p className="mt-6 text-xs uppercase tracking-widest text-bento-teal">— Maria C., Residente</p>
           </div>
        </section>

        <Blog />
        <Testimonials />
        <FAQ />
        
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;