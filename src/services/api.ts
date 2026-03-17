export const api = {
  /**
   * POST /quiz/start
   * Inicia a sessão do quiz
   */
  startQuiz: async () => {
    return { sessionId: 'sess_' + Math.random().toString(36).substr(2, 9) };
  },

  /**
   * Faz a requisição para o n8n e retorna a URL do PDF (blob ou link)
   */
  downloadPdf: async (
    type: 'cpf' | 'cnpj',
    documentNumber: string,
    leadData: any,
    formattedAnswers: any,
    totalScore: number
  ) => {
    const webhookUrl = 'https://n8n.maisflux.site/webhook/148bb096-2293-4844-a8a4-472eb73be8c7';
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/pdf, application/json, text/plain, */*'
        },
        body: JSON.stringify({
          consultType: type,
          document: documentNumber,
          lead: leadData,
          quiz: formattedAnswers,
          score: totalScore
        }),
      });

      if (!response.ok) {
        console.error(`[API] Erro ao consultar ${type}:`, response.statusText);
        return null;
      }

      // Clona a resposta para podermos ler como texto primeiro sem inutilizar o blob
      const clone = response.clone();
      
      try {
        const text = await clone.text();
        
        // DEBUG: Mostra exatamente o que o n8n retornou na tela do usuário
        alert(`[DEBUG] Resposta do n8n para ${type.toUpperCase()}:\n\n${text.substring(0, 500)}`);
        
        // 1. Verifica se a resposta é apenas uma string com o link do Supabase
        const trimmedText = text.trim().replace(/"/g, ''); // Remove aspas se vier como "https://..."
        if (trimmedText.startsWith('http')) {
          return trimmedText;
        }

        // 2. Verifica se é um JSON contendo o link
        const data = JSON.parse(text);
        
        // Função para buscar qualquer link HTTP dentro do JSON retornado pelo n8n
        const findUrl = (obj: any): string | null => {
          if (!obj) return null;
          if (Array.isArray(obj)) return findUrl(obj[0]); // Se o n8n retornar um array de itens
          if (typeof obj === 'object') {
            // Chaves comuns
            const directUrl = obj.pdfUrl || obj.url || obj.file || obj.link || obj.supabaseUrl;
            if (directUrl && typeof directUrl === 'string' && directUrl.startsWith('http')) {
              return directUrl;
            }
            // Busca profunda em todos os valores do objeto
            for (const key in obj) {
              const val = obj[key];
              if (typeof val === 'string' && val.startsWith('http')) return val;
              if (typeof val === 'object') {
                const nested = findUrl(val);
                if (nested) return nested;
              }
            }
          }
          return null;
        };

        const url = findUrl(data);
        if (url) return url;
        
        console.error(`[API] JSON retornado para ${type} não contém um link HTTP válido:`, data);
      } catch (e) {
        // Se falhar ao ler como texto/JSON, ignora e tenta ler como arquivo binário (Blob) abaixo
      }

      // 3. Fallback: Se não for um link de texto nem JSON, assume que é o arquivo binário do PDF
      const blob = await response.blob();
      if (blob.size > 0) {
        return window.URL.createObjectURL(blob);
      }
      
      console.error(`[API] n8n retornou uma resposta vazia para ${type}`);
      return null;
    } catch (error) {
      console.error(`[API] Erro de rede ao consultar ${type}:`, error);
      return null;
    }
  },

  /**
   * Envia os dados para o n8n e baixa os PDFs sequencialmente
   */
  submitDiagnostic: async (
    leadData: { name: string; email: string; whatsapp: string; cpf: string; cnpj: string },
    formattedAnswers: { question: string; answer: string; score: number }[],
    totalScore: number
  ) => {
    // REMOVIDO: As chamadas automáticas para o n8n foram removidas daqui.
    // Isso evita que você perca créditos no n8n apenas por preencher o formulário.
    // O PDF só será gerado quando o usuário clicar no botão "Gerar PDF" na tela final.

    // Calcula o perfil localmente para exibir na tela final
    let profileId = 1;
    if (totalScore >= 21 && totalScore <= 30) profileId = 2;
    if (totalScore >= 31 && totalScore <= 40) profileId = 3;
    if (totalScore >= 41) profileId = 4;

    return { 
      success: true, 
      profileId,
      pdfs: {
        cpf: null,
        cnpj: null
      }
    };
  }
};

