export interface Achievement {
  description: string;
}

export interface Ruler {
  ruler: string;
  dynasty: string;
  period: string;
  description: string;
  achievements: Achievement[];
}

export interface Period {
  years: string;
  description: string;
  rulers: Record<string, Ruler[]>;
}

export interface HistoricalData {
  [periodKey: string]: Period;
}

export interface RulerTile {
  name: string;
  dynasty: string;
  period: string;
  region: string;
  image: string;
}

// Add this to your existing exports
export * from './quiz';

export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
}

export interface TooltipProps {
  content: string;
  x: number;
  y: number;
  visible: boolean;
}

export type PeriodKey = 'Ancient' | 'Classical' | 'Medieval' | 'Sultanate' | 'EarlyModern' | 'LateModern';
