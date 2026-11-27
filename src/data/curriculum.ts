import { Unit, DailyChallenge, Achievement, LeaguePlayer } from '../types';

export const UNITS: Unit[] = [
  {
    id: 'unit-1',
    title: 'Unidade 1: Primeiros Mergulhos',
    description: 'Domine a regra 50-30-20 e controle seus gastos sem sufoco.',
    color: '#0284C7',
    lessons: [
      {
        id: 'u1-l1',
        title: 'Regra 50-30-20',
        icon: '🧭',
        xpReward: 40,
        coinReward: 30,
        questions: [
          {
            id: 'q1',
            type: 'multiple_choice',
            prompt: 'Na regra 50-30-20, para onde vão os 50% da sua renda líquida?',
            options: [
              'Necessidades básicas (moradia, contas, transporte)',
              'Lazer, streaming e delivery no fim de semana',
              'Investimentos de alto risco na bolsa',
            ],
            correctIndex: 0,
            explanation:
              'Metade da renda cobre despesas essenciais para viver; 30% ficam para desejos e 20% para metas e reserva.',
          },
          {
            id: 'q2',
            type: 'math',
            prompt: 'Se você ganha R$ 1.500 por mês, quanto deve separar nos 20% de poupança/metas?',
            options: ['R$ 150', 'R$ 300', 'R$ 450'],
            correctIndex: 1,
            explanation: '20% de R$ 1.500 = 0,20 × 1.500 = R$ 300 por mês.',
          },
        ],
      },
      {
        id: 'u1-l2',
        title: 'Gastos Invisíveis',
        icon: '🔍',
        xpReward: 50,
        coinReward: 35,
        questions: [
          {
            id: 'q3',
            type: 'math',
            prompt: 'Um lanche de R$ 12 todos os dias úteis (22 dias no mês) custa quanto no fim do mês?',
            options: ['R$ 184', 'R$ 264', 'R$ 310'],
            correctIndex: 1,
            explanation: '22 dias × R$ 12 = R$ 264 mensais (mais de R$ 3.100 no ano!).',
          },
          {
            id: 'q4',
            type: 'true_false',
            prompt: 'Assinaturas baratas esquecidas no cartão não afetam o orçamento anual.',
            options: ['Verdadeiro', 'Falso'],
            correctIndex: 1,
            explanation:
              'Falso! Pequenas cobranças recorrentes somadas drenam dinheiro que poderia render juros a seu favor.',
          },
        ],
      },
      {
        id: 'u1-l3',
        title: 'Pague-se Primeiro',
        icon: '💰',
        xpReward: 60,
        coinReward: 40,
        questions: [
          {
            id: 'q5',
            type: 'multiple_choice',
            prompt: 'Qual o melhor momento do mês para guardar dinheiro?',
            options: [
              'No último dia do mês, se sobrar algo',
              'Assim que o salário ou mesada cai na conta',
              'Apenas no 13º salário',
            ],
            correctIndex: 1,
            explanation:
              'Transferir sua meta logo ao receber evita gastar por impulso antes de poupar.',
          },
        ],
      },
    ],
  },
  {
    id: 'unit-2',
    title: 'Unidade 2: Escudo & Juros',
    description: 'Construa sua reserva de emergência e fuja das armadilhas do crédito.',
    color: '#0D9488',
    lessons: [
      {
        id: 'u2-l1',
        title: 'Reserva de Emergência',
        icon: '🛡️',
        xpReward: 70,
        coinReward: 45,
        questions: [
          {
            id: 'q6',
            type: 'multiple_choice',
            prompt: 'Qual característica é obrigatória para investir sua Reserva de Emergência?',
            options: [
              'Liquidez diária e baixo risco (resgate rápido)',
              'Alta volatilidade com chance de dobrar em 1 semana',
              'Prazo fechado de 5 anos sem poder sacar',
            ],
            correctIndex: 0,
            explanation:
              'Imprevistos não marcam hora: sua reserva precisa estar segura e disponível no mesmo dia.',
          },
        ],
      },
      {
        id: 'u2-l2',
        title: 'Juros Compostos',
        icon: '📈',
        xpReward: 80,
        coinReward: 50,
        questions: [
          {
            id: 'q7',
            type: 'true_false',
            prompt: 'No rotativo do cartão de crédito, os juros compostos trabalham contra você como bola de neve.',
            options: ['Verdadeiro', 'Falso'],
            correctIndex: 0,
            explanation:
              'Verdadeiro! Pagar apenas o mínimo da fatura faz os juros incidirem sobre juros acumulados.',
          },
          {
            id: 'q8',
            type: 'math',
            prompt: 'Você aplicou R$ 1.000 rendendo 1% ao mês. Quanto terá após o 1º mês?',
            options: ['R$ 1.001', 'R$ 1.010', 'R$ 1.100'],
            correctIndex: 1,
            explanation: '1% de R$ 1.000 = R$ 10 de rendimento, totalizando R$ 1.010.',
          },
        ],
      },
    ],
  },
];

export const INITIAL_CHALLENGES: DailyChallenge[] = [
  {
    id: 'ch-1',
    title: 'Dia Zero de Delivery',
    description: 'Passe 24h preparando suas refeições em casa sem pedir comida por app.',
    coinReward: 40,
    xpReward: 30,
    completed: false,
  },
  {
    id: 'ch-2',
    title: 'Raio-X das Assinaturas',
    description: 'Revise seu extrato e cancele ou pause 1 serviço que você quase não usa.',
    coinReward: 60,
    xpReward: 50,
    completed: false,
  },
  {
    id: 'ch-3',
    title: 'Regra das 48 Horas',
    description: 'Adie qualquer compra por impulso por 2 dias antes de passar o cartão.',
    coinReward: 50,
    xpReward: 40,
    completed: false,
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Primeiro Mergulho',
    description: 'Alcançou seus primeiros 100 XP no TubaGrana.',
    icon: '🌊',
    requiredXp: 100,
  },
  {
    id: 'ach-2',
    title: 'Caçador de Juros',
    description: 'Ultrapassou a marca de 200 XP estudando finanças.',
    icon: '🦈',
    requiredXp: 200,
  },
  {
    id: 'ach-3',
    title: 'Cofre Blindado',
    description: 'Atingiu 350 XP e dominou a reserva de emergência.',
    icon: '💎',
    requiredXp: 350,
  },
];

export const LEAGUE_PLAYERS: LeaguePlayer[] = [
  { id: 'p1', name: 'Marina G.', avatar: '🐬', xp: 340 },
  { id: 'p2', name: 'Kauan R.', avatar: '🐙', xp: 260 },
  { id: 'p3', name: 'Guilherme A.', avatar: '🐢', xp: 185 },
  { id: 'p4', name: 'Luana M.', avatar: '🦀', xp: 95 },
];