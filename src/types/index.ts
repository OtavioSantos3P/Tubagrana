export type TabName = 'trilha' | 'desafios' | 'conquistas' | 'perfil' | 'liga';

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MapNode {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  xpReward: number;
  coinsReward: number;
  islandLabel?: string;
  offsetX: number; // Deslocamento horizontal para formar o caminho sinuoso no mapa
  questions: Question[];
}

export interface WeeklyTask {
  id: string;
  title: string;
  current: number;
  target: number;
  rewardCoins: number;
  rewardXp: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  points: number;
  icon: string;
  unlocked: boolean;
}

export interface LeagueMember {
  id: string;
  rank: number;
  name: string;
  xp: number;
  trend: 'up' | 'same' | 'down';
  isUser?: boolean;
}
