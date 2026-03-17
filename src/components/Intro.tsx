import { motion } from 'motion/react';
import { ArrowRight, Eye } from 'lucide-react';

interface IntroProps {
  onNext: () => void;
}

export function Intro({ onNext }: IntroProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen flex flex-col items-center justify-center p-6 bg-brand-gray"
    >
      <div className="max-w-xl w-full bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100 space-y-8">
        <div className="w-16 h-16 bg-brand-blue/5 rounded-2xl flex items-center justify-center mb-6">
          <Eye className="w-8 h-8 text-brand-blue" />
        </div>
        
        <div className="space-y-6">
          <p className="text-lg text-slate-600 font-medium">
            Antes de pedir crédito, existe uma pergunta que quase nenhum empresário sabe responder:
          </p>
          
          <h2 className="text-3xl font-bold text-brand-blue leading-tight">
            Como o banco <span className="text-brand-gold">realmente enxerga</span> a minha empresa hoje?
          </h2>
          
          <div className="space-y-4 text-slate-600">
            <p>
              Esse diagnóstico foi criado para te dar uma visão inicial sobre isso.
            </p>
            <p className="font-semibold text-brand-blue flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
              Leva menos de 3 minutos.
            </p>
          </div>
        </div>

        <button 
          onClick={onNext}
          className="w-full flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blue-light text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          Continuar
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
}
