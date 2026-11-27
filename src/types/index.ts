export type QuestionType = 'multiple_choice' | 'math' | 'true_false';

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  icon: string;
  xpReward: number;
  coinReward: number;
  questions: Question[];
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  color: string;
  lessons: Lesson[];
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  coinReward: number;
  xpReward: number;
  completed: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  requiredXp: number;
}

export interface LeaguePlayer {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  isUser?: boolean;
}