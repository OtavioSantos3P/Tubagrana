import { MapNode, WeeklyTask, Achievement, LeagueMember } from '../types';

export const MAP_NODES: MapNode[] = [
  {
    id: 'node-1',
    number: 1,
    title: 'A Regra 50-30-20',
    subtitle: 'Organize sua renda na ilha inicial',
    xpReward: 50,
    coinsReward: 10,
    islandLabel: 'Ilha do Orçamento',
    offsetX: -65,
    questions: [
      {
        id: 'q1',
        question: 'Na regra 50-30-20, quanto da sua renda deve ir para gastos essenciais?',
        options: ['20% da renda', '50% da renda', '80% da renda'],
        correctIndex: 1,
        explanation: '50% vai para essenciais, 30% para desejos pessoais e 20% para guardar ou investir!'
      },
      {
        id: 'q2',
        question: 'Se você ganhou R$ 500 de bolsa, quanto deve separar para investimentos (20%)?',
        options: ['R$ 50', 'R$ 100', 'R$ 250'],
        correctIndex: 1,
        explanation: '20% de R$ 500 equivale a R$ 100. Pague-se primeiro assim que receber!'
      }
    ]
  },
  {
    id: 'node-2',
    number: 2,
    title: 'Reserva de Emergência',
    subtitle: 'Navegue seguro contra imprevistos',
    xpReward: 60,
    coinsReward: 15,
    offsetX: -85,
    questions: [
      {
        id: 'q3',
        question: 'Onde sua reserva de emergência deve ficar guardada?',
        options: [
          'Investimento com liquidez diária e segurança',
          'Dinheiro preso por 5 anos sem resgate',
          'Ações de altíssimo risco'
        ],
        correctIndex: 0,
        explanation: 'A reserva precisa estar acessível a qualquer momento (liquidez diária) e protegida.'
      }
    ]
  },
  {
    id: 'node-3',
    number: 3,
    title: 'Fugindo das Dívidas',
    subtitle: 'Evite o redemoinho do cartão',
    xpReward: 70,
    coinsReward: 15,
    offsetX: -55,
    questions: [
      {
        id: 'q4',
        question: 'Qual é a melhor prática ao usar o cartão de crédito?',
        options: [
          'Pagar apenas o valor mínimo da fatura',
          'Pagar o valor total da fatura até o vencimento',
          'Parcelar compras pequenas em 12x com juros'
        ],
        correctIndex: 1,
        explanation: 'O rotativo do cartão tem os juros mais altos do mercado. Sempre pague o total!'
      }
    ]
  },
  {
    id: 'node-4',
    number: 4,
    title: 'O que é Juros Compostos?',
    subtitle: 'A força da maré a seu favor',
    xpReward: 80,
    coinsReward: 20,
    offsetX: 55,
    questions: [
      {
        id: 'q5',
        question: 'O que são juros compostos?',
        options: [
          'Juros calculados apenas sobre o valor inicial',
          'Juros calculados sobre o valor inicial + juros acumulados',
          'Uma taxa cobrada apenas em contas correntes'
        ],
        correctIndex: 1,
        explanation: 'Nos juros compostos ("juros sobre juros"), os rendimentos anteriores também passam a render!'
      }
    ]
  },
  {
    id: 'node-5',
    number: 5,
    title: 'Ilha dos Investimentos',
    subtitle: 'Tesouro Direto, CDB e Renda Fixa',
    xpReward: 100,
    coinsReward: 30,
    islandLabel: 'Ilha do Tesouro',
    offsetX: 75,
    questions: [
      {
        id: 'q6',
        question: 'O que significa um CDB render 100% do CDI?',
        options: [
          'Que você dobra o dinheiro todo mês',
          'Que ele acompanha de perto a taxa básica de juros do país',
          'Que o dinheiro não tem rendimento algum'
        ],
        correctIndex: 1,
        explanation: 'O CDI anda muito próximo da taxa Selic, tornando o CDB 100% CDI uma ótima porta de entrada na renda fixa!'
      }
    ]
  }
];

export const INITIAL_WEEKLY_TASKS: WeeklyTask[] = [
  {
    id: 'task-1',
    title: 'Registrar gastos da semana',
    current: 0,
    target: 5,
    rewardCoins: 25,
    rewardXp: 50,
  },
  {
    id: 'task-2',
    title: 'Economizar R$ 10 no lanche',
    current: 0,
    target: 1,
    rewardCoins: 20,
    rewardXp: 40,
  },
  {
    id: 'task-3',
    title: 'Completar 2 lições no mapa',
    current: 1,
    target: 2,
    rewardCoins: 30,
    rewardXp: 60,
  },
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Âncora de Ouro',
    description: 'Completou sua primeira lição financeira.',
    points: 100,
    icon: '⚓',
    unlocked: true,
  },
  {
    id: 'ach-2',
    title: 'Mestre do Orçamento',
    description: 'Dominou a regra 50-30-20 sem errar.',
    points: 200,
    icon: '🏅',
    unlocked: true,
  },
  {
    id: 'ach-3',
    title: 'Guardião da Reserva',
    description: 'Alcançou 5 dias seguidos de ofensiva.',
    points: 80,
    icon: '🛡️',
    unlocked: false,
  },
  {
    id: 'ach-4',
    title: 'Pérola de Ouro',
    description: 'Acumulou 250 TubaCoins na carteira.',
    points: 150,
    icon: '🦪',
    unlocked: true,
  },
  {
    id: 'ach-5',
    title: 'Tubarão Investidor',
    description: 'Concluiu toda a trilha da Ilha do Tesouro.',
    points: 300,
    icon: '🦈',
    unlocked: false,
  },
];

export const LEAGUE_MEMBERS: LeagueMember[] = [
  { id: 'u1', rank: 1, name: 'Você (Tubarão)', xp: 420, trend: 'up', isUser: true },
  { id: 'u2', rank: 2, name: 'Marina G.', xp: 390, trend: 'up' },
  { id: 'u3', rank: 3, name: 'Kauan S.', xp: 345, trend: 'same' },
  { id: 'u4', rank: 4, name: 'Guilherme R.', xp: 310, trend: 'same' },
  { id: 'u5', rank: 5, name: 'Gabi M.', xp: 280, trend: 'down' },
];
