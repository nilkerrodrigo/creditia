export interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    score: number;
  }[];
}

export const questions: Question[] = [
  {
    id: 1,
    text: "Há quanto tempo sua empresa tem CNPJ ativo?",
    options: [
      { text: "Menos de 6 meses", score: 1 },
      { text: "De 6 meses a 1 ano", score: 2 },
      { text: "De 1 a 3 anos", score: 3 },
      { text: "Mais de 3 anos", score: 4 },
    ]
  },
  {
    id: 2,
    text: "Qual é o faturamento médio mensal da sua empresa?",
    options: [
      { text: "Até R$10 mil", score: 1 },
      { text: "De R$10 mil a R$50 mil", score: 2 },
      { text: "De R$50 mil a R$200 mil", score: 3 },
      { text: "Acima de R$200 mil", score: 4 },
    ]
  },
  {
    id: 3,
    text: "Sua empresa emite nota fiscal com frequência?",
    options: [
      { text: "Sim, regularmente", score: 4 },
      { text: "Às vezes", score: 3 },
      { text: "Raramente", score: 2 },
      { text: "Não", score: 1 },
    ]
  },
  {
    id: 4,
    text: "Sua contabilidade está em dia?",
    options: [
      { text: "Sim", score: 4 },
      { text: "Parcialmente", score: 2 },
      { text: "Não sei dizer", score: 1 },
      { text: "Não", score: 1 },
    ]
  },
  {
    id: 5,
    text: "Você tem controle do fluxo de caixa da empresa?",
    options: [
      { text: "Sim, com clareza", score: 4 },
      { text: "Mais ou menos", score: 3 },
      { text: "Muito pouco", score: 2 },
      { text: "Não tenho", score: 1 },
    ]
  },
  {
    id: 6,
    text: "Você sabe exatamente quais dívidas sua empresa possui hoje?",
    options: [
      { text: "Sim", score: 4 },
      { text: "Tenho uma ideia", score: 3 },
      { text: "Não com precisão", score: 2 },
      { text: "Não sei", score: 1 },
    ]
  },
  {
    id: 7,
    text: "Sua empresa ou algum sócio possui restrição financeira hoje?",
    options: [
      { text: "Não", score: 4 },
      { text: "Sim", score: 1 },
      { text: "Não sei", score: 2 },
    ]
  },
  {
    id: 8,
    text: "Você já tentou crédito empresarial antes?",
    options: [
      { text: "Sim, consegui", score: 4 },
      { text: "Sim, mas fui negado", score: 2 },
      { text: "Nunca tentei", score: 3 },
      { text: "Tentei, mas não entendi o motivo da negativa", score: 1 },
    ]
  },
  {
    id: 9,
    text: "Hoje, o principal motivo para buscar crédito é:",
    options: [
      { text: "Capital de giro", score: 3 },
      { text: "Crescimento da empresa", score: 4 },
      { text: "Quitar ou reorganizar dívidas", score: 1 },
      { text: "Comprar equipamentos ou estrutura", score: 4 },
      { text: "Expansão", score: 4 },
    ]
  },
  {
    id: 10,
    text: "Quanto de crédito você gostaria de conseguir hoje?",
    options: [
      { text: "Até R$50 mil", score: 1 },
      { text: "De R$50 mil a R$200 mil", score: 2 },
      { text: "De R$200 mil a R$500 mil", score: 3 },
      { text: "Acima de R$500 mil", score: 4 },
    ]
  },
  {
    id: 11,
    text: "Você sabe qual banco teria mais chance de aprovar sua empresa hoje?",
    options: [
      { text: "Sim", score: 4 },
      { text: "Tenho algumas opções", score: 3 },
      { text: "Não", score: 1 },
      { text: "Nunca pensei nisso", score: 1 },
    ]
  },
  {
    id: 12,
    text: "Você sente que hoje está pedindo crédito com estratégia ou no escuro?",
    options: [
      { text: "Com estratégia", score: 4 },
      { text: "Mais ou menos", score: 3 },
      { text: "No escuro", score: 1 },
      { text: "Nunca parei para analisar isso", score: 1 },
    ]
  }
];

export const profiles = {
  1: {
    title: "Sua empresa ainda está construindo base para crédito",
    message: "Hoje, seu diagnóstico indica que sua empresa ainda precisa fortalecer alguns pilares fundamentais antes de acessar crédito com mais segurança. Isso não significa que você não pode conseguir crédito. Significa que pedir do jeito errado agora pode travar ainda mais seu caminho."
  },
  2: {
    title: "Sua empresa tem potencial, mas existem travas que podem impedir a aprovação",
    message: "Seu diagnóstico mostra que sua empresa já possui sinais positivos, mas ainda existem fatores que podem reduzir suas chances de aprovação ou fazer você buscar crédito no banco errado."
  },
  3: {
    title: "Sua empresa tem boa base para crédito, mas a estratégia faz toda a diferença",
    message: "Você já está em um nível acima da maioria dos empresários. O ponto agora não é apenas saber se consegue crédito. É entender onde, como e com qual estratégia aumentar suas chances de aprovação."
  },
  4: {
    title: "Sua empresa demonstra um perfil forte para avançar no mercado de crédito",
    message: "Seu diagnóstico inicial mostra sinais positivos para acesso a crédito. Mas mesmo empresas com bom perfil podem ser negadas quando escolhem o banco errado, a linha errada ou apresentam a empresa da forma errada."
  }
};
