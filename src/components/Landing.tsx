import { motion } from 'motion/react';
import { ShieldCheck, Users, TrendingUp, ArrowRight } from 'lucide-react';

interface LandingProps {
  onStart: () => void;
}

export function Landing({ onStart }: LandingProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen flex flex-col items-center justify-center p-6 bg-brand-blue text-white"
    >
      <div className="max-w-2xl w-full space-y-12 text-center">
        <div className="space-y-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-brand-gold text-sm font-semibold tracking-wide uppercase mb-4 border border-white/10">
            Raio-X do Crédito Empresarial
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Descubra agora o <span className="text-brand-gold">Raio-X do seu CNPJ</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-xl mx-auto">
            Saiba em poucos minutos como sua empresa pode estar sendo vista pelo mercado de crédito e o que pode estar travando sua aprovação.
          </p>
        </div>

        <div className="bg-brand-blue-light p-8 rounded-2xl border border-white/5 text-left shadow-2xl">
          <h3 className="text-xl font-semibold mb-6 text-center">Você vai descobrir:</h3>
          <ul className="space-y-4">
            {[
              "Seu nível de preparo para crédito",
              "Possíveis travas de aprovação",
              "Seu potencial de acesso a crédito",
              "Se você está pedindo crédito no escuro"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="mt-1 bg-brand-gold/20 p-1 rounded-full">
                  <ShieldCheck className="w-4 h-4 text-brand-gold" />
                </div>
                <span className="text-slate-200">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <button 
          onClick={onStart}
          className="w-full md:w-auto flex items-center justify-center gap-2 bg-brand-gold hover:bg-brand-gold-hover text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-brand-gold/20 hover:shadow-brand-gold/40 hover:-translate-y-1"
        >
          Começar meu diagnóstico
          <ArrowRight className="w-5 h-5" />
        </button>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-center gap-8 text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-brand-gold" />
            <span className="text-sm font-medium">4 anos de experiência</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-brand-gold" />
            <span className="text-sm font-medium">+2.857 empresas atendidas</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-brand-gold" />
            <span className="text-sm font-medium">+R$27M em crédito liberado</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
