import { Module, Challenge } from '../types';

export const MODULES: Module[] = [
  {
    id: 'mod-1',
    title: 'Módulo 1: Primeiros Mergulhos',
    description: 'Domine o básico do dinheiro, orçamento e o método 50-30-20.',
    color: '#0EA5E9',
    lessons: [
      {
        id: 'les-1',
        title: 'A Regra 50-30-20',
        subtitle: 'Como dividir sua mesada ou primeiro salário',
        xpReward: 50,
        coinsReward: 25,
        icon: '🦈',
        questions: [
          {
            id: 'q1',
            question: 'Na regra 50-30-20, quanto da sua renda deve ir para necessidades essenciais (transporte, alimentação, contas)?',
            options: ['20%', '30%', '50%', '80%'],
            correctIndex: 2,
            explanation: '50% vai para gastos essenciais, 30% para desejos pessoais/lazer e 20% para poupança e investimentos!'
          },
          {
            id: 'q2',
            question: 'Você ganhou R$ 400 de bolsa de estágio. Seguindo os 20% de economia, quanto deve guardar?',
            options: ['R$ 40', 'R$ 80', 'R$ 120', 'R$ 200'],
            correctIndex: 1,
            explanation: '20% de R$ 400 é R$ 80 (0,20 × 400 = 80). Guardar logo que recebe evita gastar por impulso!'
          },
          {
            id: 'q3',
            question: 'Comprar um lanche extra por impulso entra em qual fatia do método 50-30-20?',
            options: ['50% (Essenciais)', '30% (Desejos)', '20% (Investimentos)', 'Nenhuma'],
            correctIndex: 1,
            explanation: 'Gastos não essenciais com lazer e alimentação fora de casa fazem parte dos 30% de desejos.'
          }
        ]
      },
      {
        id: 'les-2',
        title: 'Reserva de Emergência',
        subtitle: 'Seu escudo contra imprevistos',
        xpReward: 60,
        coinsReward: 30,
        icon: '🛡️',
        questions: [
          {
            id: 'q4',
            question: 'Qual é a principal característica de onde guardar a reserva de emergência?',
            options: [
              'Risco altíssimo para dobrar rápido',
              'Liquidez diária e alta segurança',
              'Dinheiro preso por 5 anos',
              'Guardar embaixo do colchão'
            ],
            correctIndex: 1,
            explanation: 'A reserva precisa estar disponível imediatamente (liquidez diária) e protegida da inflação, como no Tesouro Selic ou CDB 100% CDI.'
          },
          {
            id: 'q5',
            question: 'Seus gastos mensais essenciais são R$ 500. Qual seria uma meta ideal de reserva de 6 meses?',
            options: ['R$ 1.000', 'R$ 2.500', 'R$ 3.000', 'R$ 6.000'],
            correctIndex: 2,
            explanation: '6 meses × R$ 500 = R$ 3.000. Esse valor garante tranquilidade em caso de imprevistos.'
          }
        ]
      }
    ]
  },
  {
    id: 'mod-2',
    title: 'Módulo 2: O Poder dos Juros',
    description: 'Faça os juros compostos trabalharem a seu favor e fuja das dívidas.',
    color: '#10B981',
    lessons: [
      {
        id: 'les-3',
        title: 'Juros Simples vs Compostos',
        subtitle: 'A bola de neve do bem (e do mal)',
        xpReward: 75,
        coinsReward: 40,
        icon: '📈',
        questions: [
          {
            id: 'q6',
            question: 'O que diferencia os juros compostos dos juros simples?',
            options: [
              'Incidem apenas sobre o valor inicial',
              'Incidem sobre o valor inicial + juros acumulados',
              'São sempre menores que juros simples',
              'Só existem na poupança'
            ],
            correctIndex: 1,
            explanation: 'Nos juros compostos ("juros sobre juros"), o rendimento de cada mês passa a render também nos meses seguintes!'
          },
          {
            id: 'q7',
            question: 'Qual dessas situações usa juros compostos CONTRA você?',
            options: [
              'Investir no Tesouro Direto',
              'Rotativo do cartão de crédito',
              'Comprar à vista com desconto',
              'Guardar no porquinho digital'
            ],
            correctIndex: 1,
            explanation: 'O rotativo do cartão de crédito tem uma das maiores taxas de juros compostos do mercado — pague sempre o valor total da fatura!'
          }
        ]
      }
    ]
  }
];

export const INITIAL_CHALLENGES: Challenge[] = [
  {
    id: 'ch-1',
    title: 'Semana Sem Delivery',
    description: 'Complete 2 lições para desbloquear o hábito de preparar lanches em casa.',
    target: 2,
    current: 0,
    rewardCoins: 100,
    rewardXp: 120,
    completed: false
  },
  {
    id: 'ch-2',
    title: 'Tubarão Poupador',
    description: 'Acumule 150 XP na trilha de aprendizado.',
    target: 150,
    current: 0,
    rewardCoins: 150,
    rewardXp: 100,
    completed: false
  },
  {
    id: 'ch-3',
    title: 'Ofensiva de Fogo',
    description: 'Mantenha uma sequência de estudos ativa.',
    target: 1,
    current: 1,
    rewardCoins: 50,
    rewardXp: 50,
    completed: false
  }
];
