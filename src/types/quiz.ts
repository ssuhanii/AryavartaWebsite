// types/quiz.ts
export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  explanation: string;
  points: number;
  timeLimit?: number;
  hint?: string;
}

export interface QuizState {
  currentQuestionIndex: number;
  questions: Question[];
  userAnswers: (number | null)[];
  score: number;
  timeRemaining: number;
  isCompleted: boolean;
  isStarted: boolean;
  showHint: boolean;
  hintsUsed: number;
}

export interface QuizConfig {
  totalQuestions: number;
  timePerQuestion: number;
  enableHints: boolean;
  enableTimer: boolean;
  difficulty: 'progressive' | 'fixed';
  categories: string[];
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  percentage: number;
  timeUsed: number;
  hintsUsed: number;
  categoryBreakdown: Record<string, { correct: number; total: number }>;
}