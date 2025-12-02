import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Clock, Home, Heart } from 'lucide-react';
import { Button } from './Button';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-stone-900 text-stone-400 pt-16 md:pt-20 pb-10 border-t-4 border-bento-teal">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-3 mb-6 group">
              <div className="relative w-10 h-10 flex items-center justify-center">
                 <Home className="text-bento-teal w-full h-full absolute" />
                 <Heart className="text-bento-red w-4 h-4 absolute mt-1 fill-bento-red" />
              </div>
              <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-bento-teal">Residencial</span>
                  <span className="font-serif text-2xl text-white font-bold leading-none">Bento Care</span>
              </div>
            </div>
            <p className="mb-6 leading-relaxed text-sm text-stone-300">
              Proteção e Cuidado para quem você mais ama. Nossa missão é proporcionar qualidade de vida, segurança e afeto na melhor idade.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-stone-800 p-3 rounded-full hover:bg-bento-teal hover:text-white transition-all duration-300"><Instagram size={20} /></a>
              <a href="#" className="bg-stone-800 p-3 rounded-full hover:bg-bento-blue hover:text-white transition-all duration-300"><Facebook size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-serif text-xl mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-bento-teal"></span> Navegação
            </h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#about" className="hover:text-bento-teal transition flex items-center gap-2 hover:translate-x-1 duration-200"><span>›</span> Sobre Nós</a></li>
              <li><a href="#services" className="hover:text-bento-teal transition flex items-center gap-2 hover:translate-x-1 duration-200"><span>›</span> Serviços</a></li>
              <li><a href="#team" className="hover:text-bento-teal transition flex items-center gap-2 hover:translate-x-1 duration-200"><span>›</span> Equipe Técnica</a></li>
              <li><a href="#gallery" className="hover:text-bento-teal transition flex items-center gap-2 hover:translate-x-1 duration-200"><span>›</span> Galeria</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-serif text-xl mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-bento-teal"></span> Contato
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-bento-teal shrink-0 mt-1" size={18} />
                <span>Rua das Flores, 123<br/>Jardim Bento, São Paulo - SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-bento-teal shrink-0" size={18} />
                <a href="tel:+5511999990000" className="hover:text-white transition">(11) 99999-0000</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-bento-teal shrink-0" size={18} />
                <a href="mailto:contato@bentocare.com.br" className="hover:text-white transition">contato@bentocare.com.br</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-bento-teal shrink-0 mt-1" size={18} />
                <span>Visitas: Seg a Dom<br/>09:00 às 17:00</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="text-white font-serif text-xl mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-bento-teal"></span> Fale Conosco
            </h4>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <input 
                    type="text" 
                    placeholder="Nome completo" 
                    className="w-full bg-stone-800 border border-stone-700 rounded-lg p-3 text-white focus:ring-1 focus:ring-bento-teal focus:outline-none text-sm transition-all"
                />
                 <input 
                    type="tel" 
                    placeholder="Seu WhatsApp" 
                    className="w-full bg-stone-800 border border-stone-700 rounded-lg p-3 text-white focus:ring-1 focus:ring-bento-teal focus:outline-none text-sm transition-all"
                />
                <Button variant="primary" className="w-full justify-center py-3 text-sm font-bold shadow-lg hover:shadow-bento-teal/20">Enviar Mensagem</Button>
            </form>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 text-center text-xs text-stone-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Residencial Bento Care. Todos os direitos reservados.</p>
          <p>Responsável Técnico: Dr. Nome Sobrenome | CRM 00000</p>
        </div>
      </div>
    </footer>
  );
};