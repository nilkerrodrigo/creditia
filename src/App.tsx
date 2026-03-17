import React, { useState, Component, ErrorInfo, ReactNode } from 'react';
import { AnimatePresence } from 'motion/react';
import { Landing } from './components/Landing';
import { Intro } from './components/Intro';
import { Quiz } from './components/Quiz';
import { LeadCapture } from './components/LeadCapture';
import { Loading } from './components/Loading';
import { Result } from './components/Result';
import { api } from './services/api';
import { questions } from './data/quiz';

type Step = 'landing' | 'intro' | 'quiz' | 'lead' | 'loading' | 'result';

class ErrorBoundary extends Component<{children: ReactNode}, {hasError: boolean, error: Error | null}> {
  state = { hasError: false, error: null };
  static getDerivedStateFromError(error: Error) { return { hasError: true, error }; }
  componentDidCatch(error: Error, errorInfo: ErrorInfo) { console.error("ErrorBoundary caught:", error, errorInfo); }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-brand-gray flex items-center justify-center p-6">
          <div className="bg-white p-8 rounded-2xl shadow-xl max-w-2xl w-full">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Ops! Ocorreu um erro no aplicativo.</h1>
            <p className="text-slate-600 mb-4">Por favor, tire um print desta tela e envie para o suporte:</p>
            <pre className="bg-slate-100 p-4 rounded-lg text-sm overflow-auto text-slate-800 whitespace-pre-wrap">
              {this.state.error?.message}
              {'\n\n'}
              {this.state.error?.stack}
            </pre>
            <button onClick={() => window.location.reload()} className="mt-6 bg-brand-blue text-white px-6 py-3 rounded-xl font-medium">
              Recarregar Página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [step, setStep] = useState<Step>('landing');
  const [sessionId, setSessionId] = useState<string>('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [profileId, setProfileId] = useState<number>(1);
  const [pdfs, setPdfs] = useState<{cpf: string | null, cnpj: string | null}>({cpf: null, cnpj: null});
  const [diagnosticData, setDiagnosticData] = useState<any>(null);

  const handleStart = async () => {
    const res = await api.startQuiz();
    setSessionId(res.sessionId);
    setStep('intro');
  };

  const handleAnswer = (score: number) => {
    const newAnswers = { ...answers, [currentQuestionIndex]: score };
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setStep('lead');
    }
  };

  const handleLeadSubmit = async (data: { name: string; email: string; whatsapp: string; cpf: string; cnpj: string }) => {
    // Muda para a tela de loading imediatamente
    setStep('loading');
    
    // Calcula o score total
    const totalScore = Object.values(answers).reduce((acc, curr) => acc + curr, 0);
    
    // Formata as respostas para enviar o texto legível para o n8n
    const formattedAnswers = questions.map((q, index) => {
      const score = answers[index];
      const selectedOption = q.options.find(opt => opt.score === score);
      return {
        question: q.text,
        answer: selectedOption ? selectedOption.text : 'Não respondido',
        score: score || 0
      };
    });
    
    // Salva os dados no estado para os botões de download manual
    setDiagnosticData({ lead: data, quiz: formattedAnswers, score: totalScore });
    
    // Aguarda a geração e download dos PDFs sequencialmente
    const resultRes = await api.submitDiagnostic(data, formattedAnswers, totalScore);
    
    // Define o perfil, os PDFs e avança para a tela de resultado
    setProfileId(resultRes.profileId);
    if (resultRes.pdfs) {
      setPdfs(resultRes.pdfs);
    }
    setStep('result');
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-brand-gray font-sans">
        <AnimatePresence mode="wait">
          {step === 'landing' && <Landing key="landing" onStart={handleStart} />}
          {step === 'intro' && <Intro key="intro" onNext={() => setStep('quiz')} />}
          {step === 'quiz' && (
            <Quiz 
              key="quiz" 
              currentQuestionIndex={currentQuestionIndex} 
              onAnswer={handleAnswer} 
            />
          )}
          {step === 'lead' && <LeadCapture key="lead" onSubmit={handleLeadSubmit} />}
          {step === 'loading' && <Loading key="loading" />}
          {step === 'result' && <Result key="result" profileId={profileId} pdfs={pdfs} diagnosticData={diagnosticData} />}
        </AnimatePresence>
      </div>
    </ErrorBoundary>
  );
}
