import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, User, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Olá! Bem-vindo ao Residencial Bento Care. 🏡 Eu sou a Ana, sua assistente virtual. Como posso ajudar a trazer mais tranquilidade para sua família hoje?',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      // Focus input on desktop only to avoid keyboard popping up immediately on mobile
      if (window.innerWidth > 768) {
        inputRef.current?.focus();
      }
    }
  }, [isOpen, messages]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(userMessage.text);
      
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      // Fallback is handled in service, but just in case
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Perdão, tive um pequeno lapso. Poderia repetir?",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <div className={`fixed z-[60] flex flex-col items-end pointer-events-none ${isOpen ? 'inset-0 bg-black/20 md:bg-transparent md:bottom-6 md:right-6' : 'bottom-6 right-6'}`}>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="pointer-events-auto bg-white shadow-2xl flex flex-col overflow-hidden
                w-full h-full md:w-[380px] md:h-[550px] md:rounded-2xl md:border md:border-stone-200
                absolute md:relative bottom-0 right-0"
            >
              {/* Header */}
              <div className="bg-bento-blue p-4 flex items-center justify-between text-white shrink-0 shadow-md z-10">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="bg-white/10 p-2 rounded-full border border-white/20">
                       <Sparkles size={20} className="text-bento-teal" fill="currentColor" />
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-bento-blue rounded-full"></span>
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg leading-tight">Ana | Bento Care</h3>
                    <p className="text-[10px] text-stone-300 uppercase tracking-widest font-bold">Assistente Inteligente</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="hover:bg-white/10 p-2 rounded-full transition-colors"
                  aria-label="Fechar chat"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Disclaimer */}
              <div className="bg-stone-100 p-2 text-[10px] text-stone-500 text-center border-b border-stone-200 flex items-center justify-center gap-1">
                <Info size={12} />
                <span>IA para triagem. Para emergências, ligue 192.</span>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 bg-[#f8fafc] space-y-4">
                {messages.map((msg) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.role === 'model' && (
                        <div className="w-8 h-8 rounded-full bg-bento-teal/10 flex items-center justify-center mr-2 self-end mb-1 shrink-0 border border-bento-teal/20">
                            <Sparkles size={14} className="text-bento-teal" />
                        </div>
                    )}
                    <div
                      className={`max-w-[80%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm relative ${
                        msg.role === 'user'
                          ? 'bg-bento-teal text-white rounded-br-sm'
                          : 'bg-white text-stone-700 border border-stone-200 rounded-bl-sm'
                      }`}
                    >
                      {msg.text}
                      <span className={`text-[9px] block mt-1 opacity-70 ${msg.role === 'user' ? 'text-right text-white' : 'text-right text-stone-400'}`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </motion.div>
                ))}
                
                {isLoading && (
                  <div className="flex justify-start items-end">
                     <div className="w-8 h-8 rounded-full bg-bento-teal/10 flex items-center justify-center mr-2 mb-1 border border-bento-teal/20">
                        <Sparkles size={14} className="text-bento-teal" />
                    </div>
                    <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm border border-stone-200 shadow-sm flex gap-1.5 items-center">
                      <span className="w-1.5 h-1.5 bg-bento-teal/60 rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-bento-teal/60 rounded-full animate-bounce delay-100"></span>
                      <span className="w-1.5 h-1.5 bg-bento-teal/60 rounded-full animate-bounce delay-200"></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-3 md:p-4 bg-white border-t border-stone-100 flex gap-2 shrink-0 safe-area-bottom">
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Digite sua dúvida..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="flex-1 bg-stone-50 border border-stone-200 rounded-full px-4 py-3 focus:outline-none focus:border-bento-teal focus:ring-1 focus:ring-bento-teal text-sm text-stone-700 placeholder:text-stone-400"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !inputText.trim()}
                  className="bg-bento-blue text-white w-12 h-12 rounded-full hover:bg-bento-teal disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-lg transform active:scale-95"
                >
                  <Send size={18} className={isLoading ? 'opacity-0' : 'ml-0.5'} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`pointer-events-auto bg-bento-teal hover:bg-bento-blue text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group relative z-50 ${isOpen ? 'hidden' : 'flex'}`}
          aria-label="Abrir chat"
        >
          <MessageCircle size={28} />
          {/* Pulse Effect */}
          <span className="absolute inset-0 rounded-full border border-bento-teal animate-ping opacity-75"></span>
          
          {/* Notification badge */}
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-bento-red rounded-full border-2 border-white"></span>
          
          <span className="absolute right-full mr-4 bg-white text-bento-blue px-4 py-2 rounded-xl text-sm font-bold shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
            Posso ajudar? 👋
          </span>
        </button>
      </div>
    </>
  );
};