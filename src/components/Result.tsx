import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ShieldAlert, CheckCircle, Download, Loader2, FileText } from 'lucide-react';
import { profiles } from '../data/quiz';
import { api } from '../services/api';

interface ResultProps {
  profileId: number;
  pdfs?: { cpf: string | null, cnpj: string | null };
  diagnosticData?: any;
}

export function Result({ profileId, pdfs, diagnosticData }: ResultProps) {
  const profile = profiles[profileId as keyof typeof profiles];
  
  const [localPdfs, setLocalPdfs] = useState({
    cpf: pdfs?.cpf || null,
    cnpj: pdfs?.cnpj || null
  });
  const [loadingCpf, setLoadingCpf] = useState(false);
  const [loadingCnpj, setLoadingCnpj] = useState(false);

  const handleGenerate = async (type: 'cpf' | 'cnpj') => {
    if (!diagnosticData) {
      alert("Dados não encontrados. Por favor, atualize a página e refaça o teste.");
      return;
    }

    type === 'cpf' ? setLoadingCpf(true) : setLoadingCnpj(true);
    
    try {
      const url = await api.downloadPdf(
        type, 
        diagnosticData.lead[type], 
        diagnosticData.lead, 
        diagnosticData.quiz, 
        diagnosticData.score
      );
      
      if (url) {
        setLocalPdfs(prev => ({ ...prev, [type]: url }));
      } else {
        alert(`Erro: O n8n não retornou o PDF do ${type.toUpperCase()}. Verifique o histórico de execuções no seu n8n.`);
      }
    } catch (error) {
      console.error(error);
      alert("Ocorreu um erro inesperado ao tentar gerar o PDF.");
    } finally {
      type === 'cpf' ? setLoadingCpf(false) : setLoadingCnpj(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-brand-gray py-12 px-6"
    >
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Result Card */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-brand-gold"></div>
          
          <div className="flex items-center gap-2 text-brand-gold font-semibold uppercase tracking-wider text-sm mb-6">
            <AlertCircle className="w-5 h-5" />
            Diagnóstico Inicial
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-brand-blue mb-6 leading-tight">
            {profile.title}
          </h1>
          
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            {profile.message}
          </p>

          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <h3 className="font-semibold text-brand-blue mb-4 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-500" />
              Atenção importante:
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Este diagnóstico mostra sinais iniciais baseados nas suas respostas, mas <strong className="text-brand-blue">não substitui a análise de um especialista</strong>. Interpretar corretamente o diagnóstico é o que separa quem recebe aprovação de quem continua recebendo negativas.
            </p>
          </div>
        </div>

        {/* Download Buttons */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 text-center space-y-6">
          <h3 className="text-xl font-bold text-brand-blue">Seus Relatórios</h3>
          <p className="text-slate-600 text-sm">
            Acesse seus relatórios detalhados em PDF abaixo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {localPdfs.cpf ? (
              <a 
                href={localPdfs.cpf}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-4 rounded-xl font-medium transition-all shadow-lg shadow-emerald-600/20"
              >
                <FileText className="w-5 h-5" />
                Abrir PDF do CPF
              </a>
            ) : (
              <button 
                onClick={() => handleGenerate('cpf')}
                disabled={loadingCpf}
                className="flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blue-light disabled:bg-slate-400 text-white px-6 py-4 rounded-xl font-medium transition-all"
              >
                {loadingCpf ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
                {loadingCpf ? 'Gerando CPF...' : 'Gerar PDF do CPF'}
              </button>
            )}
            
            {localPdfs.cnpj ? (
              <a 
                href={localPdfs.cnpj}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-4 rounded-xl font-medium transition-all shadow-lg shadow-emerald-600/20"
              >
                <FileText className="w-5 h-5" />
                Abrir PDF do CNPJ
              </a>
            ) : (
              <button 
                onClick={() => handleGenerate('cnpj')}
                disabled={loadingCnpj}
                className="flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blue-light disabled:bg-slate-400 text-white px-6 py-4 rounded-xl font-medium transition-all"
              >
                {loadingCnpj ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
                {loadingCnpj ? 'Gerando CNPJ...' : 'Gerar PDF do CNPJ'}
              </button>
            )}
          </div>
        </div>

        {/* Final Message */}
        <div className="bg-brand-blue text-white rounded-3xl p-8 md:p-12 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-brand-gold" />
          </div>
          
          <h2 className="text-2xl md:text-3xl font-bold leading-tight">
            Análise Completa em Andamento
          </h2>
          
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Recebemos seus dados com sucesso. Nossa equipe de especialistas fará uma análise aprofundada do seu CPF e CNPJ e entrará em contato em breve pelo WhatsApp para apresentar os próximos passos.
          </p>
        </div>

      </div>
    </motion.div>
  );
}
