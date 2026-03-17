import { motion, AnimatePresence } from 'motion/react';
import { questions } from '../data/quiz';

interface QuizProps {
  currentQuestionIndex: number;
  onAnswer: (score: number) => void;
}

export function Quiz({ currentQuestionIndex, onAnswer }: QuizProps) {
  const question = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / questions.length) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-brand-gray">
      {/* Progress Bar */}
      <div className="h-2 w-full bg-slate-200 fixed top-0 left-0 z-50">
        <motion.div 
          className="h-full bg-brand-gold"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <div className="flex-1 flex items-center justify-center p-6 pt-12">
        <div className="max-w-2xl w-full">
          <div className="mb-8 text-sm font-semibold text-slate-400 tracking-wider uppercase">
            Pergunta {currentQuestionIndex + 1} de {questions.length}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestionIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-brand-blue leading-tight">
                {question.text}
              </h2>

              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => onAnswer(option.score)}
                    className="w-full text-left p-5 rounded-2xl border-2 border-slate-200 bg-white hover:border-brand-blue hover:bg-slate-50 transition-all text-lg font-medium text-slate-700 group flex items-center justify-between"
                  >
                    <span>{option.text}</span>
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 group-hover:border-brand-blue flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-brand-blue opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
