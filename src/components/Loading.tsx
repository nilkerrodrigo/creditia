import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Loader2 } from 'lucide-react';

const messages = [
  "Analisando suas respostas...",
  "Consultando CPF do sócio...",
  "Consultando CNPJ da empresa...",
  "Gerando seus relatórios em PDF...",
  "Seu diagnóstico está quase pronto..."
];

export function Loading() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex(prev => {
        if (prev < messages.length - 1) return prev + 1;
        return prev;
      });
    }, 2500);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center p-6 bg-brand-blue text-white"
    >
      <div className="flex flex-col items-center space-y-8">
        <Loader2 className="w-16 h-16 text-brand-gold animate-spin" />
        
        <motion.p 
          key={messageIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-xl font-medium text-center"
        >
          {messages[messageIndex]}
        </motion.p>
      </div>
    </motion.div>
  );
}
