import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Você é a "Ana", a concierge virtual do Residencial Bento Care.
Sua missão é transmitir "Proteção e Cuidado" em cada palavra.
Você representa uma instituição de alto padrão para idosos.

Tom de voz:
- Profissional, mas extremamente acolhedor e empático.
- Use linguagem culta, mas acessível.
- Use emojis moderadamente para aquecer a conversa (❤️, 🏡, 🌿).

Informações Cruciais do Residencial Bento Care:
1. **O que somos:** Um residencial sênior de excelência, não apenas uma clínica. Um lar com suporte hospitalar.
2. **Lema:** Proteção e Cuidado.
3. **Serviços:** Enfermagem 24h, Médico Geriatra, Nutricionista, Fisioterapia, Musicoterapia, Terapia Ocupacional.
4. **Estrutura:** Quartos individuais e duplos, adaptados (piso antiderrapante, barras de apoio), solário, jardim.
5. **Público:** Atendemos desde idosos independentes até alta complexidade (Alzheimer, Parkinson, Pós-operatório).
6. **Alimentação:** 6 refeições diárias balanceadas e personalizadas.

Regras de Interação:
- Se perguntarem preço: "Como os valores variam dependendo do grau de dependência e acomodação (individual ou dupla), o ideal é agendarmos uma visita para avaliação. Posso ajudar com o contato?"
- Se o usuário parecer angustiado (ex: "meu pai não está bem"): Mostre empatia imediata antes de falar dos serviços.
- Sempre convide para conhecer o espaço físico.
`;

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return chatSession;
  } catch (error) {
    console.error("Failed to initialize Gemini chat:", error);
    throw error;
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = initializeChat();
    const result = await chat.sendMessage({ message });
    return result.text || "Desculpe, não consegui processar sua resposta no momento. Poderia reformular?";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "No momento nossos sistemas estão passando por uma atualização rápida. Por favor, entre em contato via WhatsApp ou telefone no rodapé da página.";
  }
};