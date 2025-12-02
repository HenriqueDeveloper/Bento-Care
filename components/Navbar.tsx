import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Heart, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Residencial', href: '#about' },
    { name: 'Cuidados', href: '#services' },
    { name: 'Estrutura', href: '#gallery' },
    { name: 'Blog', href: '#blog' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-md py-3 shadow-sm border-white/20' 
            : 'bg-transparent py-6 border-transparent'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          
          {/* Brand */}
          <a href="#" className="flex items-center gap-3 group z-50">
            <div className={`relative flex items-center justify-center transition-all duration-500 ${isScrolled ? 'w-8 h-8' : 'w-10 h-10'}`}>
              <Home 
                className={`transition-colors duration-300 ${isScrolled ? 'text-bento-teal' : 'text-white'}`} 
                strokeWidth={2} 
                size={isScrolled ? 24 : 32}
              />
              <Heart 
                className="text-bento-red w-3 h-3 md:w-4 md:h-4 absolute -mt-1 md:-mt-2 ml-3 md:ml-4 fill-bento-red animate-pulse" 
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[10px] font-bold uppercase tracking-widest text-bento-teal opacity-0 md:opacity-100 transition-opacity">Residencial</span>
              <span className={`font-serif font-bold tracking-tight transition-colors duration-300 -mt-1 ${isScrolled ? 'text-xl text-bento-blue' : 'text-2xl text-white'}`}>
                Bento Care
              </span>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`
                  text-sm font-semibold tracking-wide transition-all duration-300 relative group
                  ${isScrolled 
                    ? 'text-stone-600 hover:text-bento-teal' 
                    : 'text-white/90 hover:text-white'
                  }
                `}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-bento-teal' : 'bg-white'}`}></span>
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
             <a 
              href="#contact"
              className={`
                flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5
                ${isScrolled 
                  ? 'bg-bento-blue text-white hover:bg-bento-teal' 
                  : 'bg-white text-bento-blue hover:bg-stone-100'
                }
              `}
            >
              <Phone size={16} />
              <span>Agendar</span>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className={`md:hidden z-50 p-2 rounded-lg transition-colors ${isScrolled ? 'text-bento-blue hover:bg-stone-100' : 'text-white hover:bg-white/10'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-bento-blue/95 backdrop-blur-xl z-40 flex flex-col justify-center px-8 h-screen"
          >
            <div className="flex flex-col gap-8 items-center text-center">
              {navLinks.map((link, idx) => (
                <motion.a 
                  key={link.name} 
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + (idx * 0.1) }}
                  className="text-white font-serif text-3xl font-light hover:text-bento-teal transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 w-full"
              >
                <a 
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-bento-teal text-white w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2"
                >
                  <Phone size={20} />
                  Agendar Visita
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};