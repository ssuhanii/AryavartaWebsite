// hooks/useEraQuiz.ts - FIXED VERSION WITH DEBUGGING
import { useState, useCallback } from 'react';
import { Question, QuizState, QuizResult } from '../types/quiz';
import { EraType, ERAS, updateEraProgress, isEraUnlocked } from '../data/quizData';

interface EraQuizConfig {
  enableHints: boolean;
  enableTimer: boolean;
  passingScore: number;
}

const DEFAULT_CONFIG: EraQuizConfig = {
  enableHints: true,
  enableTimer: false, // ✅ FIXED: Timer disabled
  passingScore: 40 // ✅ FIXED: Changed to 40%
};

export const useEraQuiz = (era: EraType, config: Partial<EraQuizConfig> = {}) => {
  const [progressSaved, setProgressSaved] = useState(false); // ✅ ADDED: Flag to prevent multiple saves

  const quizConfig = { ...DEFAULT_CONFIG, ...config };
  const eraData = ERAS[era];
  
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestionIndex: 0,
    questions: eraData.questions,
    userAnswers: new Array(eraData.questions.length).fill(null),
    score: 0,
    timeRemaining: 0,
    isCompleted: false,
    isStarted: false,
    showHint: false,
    hintsUsed: 0
  });

  const [startTime, setStartTime] = useState<Date | null>(null);

  // Start quiz
  const startQuiz = useCallback(() => {
    console.log('🚀 Starting quiz for era:', era);
    setQuizState(prev => ({ ...prev, isStarted: true }));
    setStartTime(new Date());
  }, [era]);

  // Answer question
  const answerQuestion = useCallback((answerIndex: number) => {
    console.log('📝 Answering question:', answerIndex);
    setQuizState(prev => {
      const newAnswers = [...prev.userAnswers];
      newAnswers[prev.currentQuestionIndex] = answerIndex;
      
      const currentQuestion = prev.questions[prev.currentQuestionIndex];
      let newScore = prev.score;
      
      if (answerIndex === currentQuestion.correctAnswer) {
        let points = currentQuestion.points;
        if (prev.showHint) {
          points = Math.floor(points * 0.7);
        }
        newScore += points;
      }

      return {
        ...prev,
        userAnswers: newAnswers,
        score: newScore
      };
    });
  }, []);

  // Show hint
  const showHint = useCallback(() => {
    setQuizState(prev => ({
      ...prev,
      showHint: true,
      hintsUsed: prev.hintsUsed + 1
    }));
  }, []);

  // Next question - THIS IS KEY!
  const handleNextQuestion = useCallback(() => {
    console.log('➡️ Moving to next question');
    setQuizState(prev => {
      const isLastQuestion = prev.currentQuestionIndex >= prev.questions.length - 1;
      
      console.log('🔍 Is last question?', isLastQuestion);
      console.log('🔍 Current index:', prev.currentQuestionIndex);
      console.log('🔍 Total questions:', prev.questions.length);
      
      if (isLastQuestion) {
        console.log('🏁 Quiz completed!');
        return {
          ...prev,
          isCompleted: true // ✅ This sets the quiz as completed
        };
      } else {
        return {
          ...prev,
          currentQuestionIndex: prev.currentQuestionIndex + 1,
          showHint: false
        };
      }
    });
  }, []);

  // Calculate results - FIXED TO SAVE ONLY ONCE
  const calculateResults = useCallback((): QuizResult & { passed: boolean; nextEraUnlocked: EraType | null } => {
    console.log('📊 Calculating results for era:', era);
    const { questions, userAnswers, score, hintsUsed } = quizState;
    let correctAnswers = 0;
    const categoryBreakdown: Record<string, { correct: number; total: number }> = {};

    questions.forEach((question, index) => {
      const userAnswer = userAnswers[index];
      const isCorrect = userAnswer === question.correctAnswer;
      
      if (isCorrect) correctAnswers++;

      if (!categoryBreakdown[question.category]) {
        categoryBreakdown[question.category] = { correct: 0, total: 0 };
      }
      categoryBreakdown[question.category].total++;
      if (isCorrect) {
        categoryBreakdown[question.category].correct++;
      }
    });

    const timeUsed = startTime ? (new Date().getTime() - startTime.getTime()) / 1000 : 0;
    const percentage = questions.length > 0 ? (correctAnswers / questions.length) * 100 : 0;
    const passed = percentage >= quizConfig.passingScore;

    console.log('📈 Quiz results:', {
      correctAnswers,
      totalQuestions: questions.length,
      percentage: Math.round(percentage),
      passed,
      passingScore: quizConfig.passingScore
    });

    // ✅ FIXED: Only save progress once using flag
    if (!progressSaved && quizState.isCompleted) {
      console.log('💾 Saving progress (first time only)');
      try {
        updateEraProgress(era, correctAnswers, questions.length);
        setProgressSaved(true); // Prevent future saves
        console.log('✅ Progress saved for era:', era);
      } catch (error) {
        console.error('❌ Error saving progress:', error);
      }
    } else {
      console.log('⏭️ Skipping progress save (already saved or not completed)');
    }

    // Find next era
    const eraKeys = Object.keys(ERAS) as EraType[];
    const currentIndex = eraKeys.indexOf(era);
    const nextEra = currentIndex < eraKeys.length - 1 ? eraKeys[currentIndex + 1] : null;
    const nextEraUnlocked = nextEra && passed ? nextEra : null;

    if (nextEraUnlocked) {
      console.log('🔓 Next era unlocked:', nextEraUnlocked);
    }

    return {
      totalQuestions: questions.length,
      correctAnswers,
      score,
      percentage,
      timeUsed,
      hintsUsed,
      categoryBreakdown,
      passed,
      nextEraUnlocked
    };
  }, [quizState, startTime, era, quizConfig.passingScore, progressSaved]); // ✅ ADDED: progressSaved dependency

  // Reset quiz
  const resetQuiz = useCallback(() => {
    console.log('🔄 Resetting quiz');
    setProgressSaved(false); // ✅ ADDED: Reset the flag
    setStartTime(null);
    setQuizState({
      currentQuestionIndex: 0,
      questions: eraData.questions,
      userAnswers: new Array(eraData.questions.length).fill(null),
      score: 0,
      timeRemaining: 0,
      isCompleted: false,
      isStarted: false,
      showHint: false,
      hintsUsed: 0
    });
  }, [eraData.questions]);

  return {
    quizState,
    quizConfig,
    eraData,
    startQuiz,
    answerQuestion,
    showHint,
    handleNextQuestion,
    calculateResults,
    resetQuiz,
    isUnlocked: isEraUnlocked(era),
    currentQuestion: quizState.questions[quizState.currentQuestionIndex] || null,
    progress: quizState.questions.length > 0 ? 
      ((quizState.currentQuestionIndex + 1) / quizState.questions.length) * 100 : 0,
    isAnswered: quizState.userAnswers[quizState.currentQuestionIndex] !== null
  };
};
