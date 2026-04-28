import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

const quizQuestions: QuizQuestion[] = [
  {
    question: "Who was the founder of the Mauryan Empire?",
    options: ["Ashoka Great", "Ashoka the Great", "Samudraguptya", "Chandragupta Maurya"],
    answerIndex: 3
  },
  {
    question: "Which ancient text is attributed to Chanakya (Kautilya)?",
    options: ["Arthashastra", "Manusmriti", "Ramayana", "Rigveda"],
    answerIndex: 0
  },
  {
    question: "Which kingdom did Bimbisara notably annex, providing access to valuable trade routes?",
    options: ["Kosala", "Anga", "Vajji", "Avanti"],
    answerIndex: 1
  },
  {
    question: "What was the capital of Prasenjit's Kosala kingdom?",
    options: ["Rajagriha", "Sravasti", "Pataliputra", "Ujjain"],
    answerIndex: 1
  },
  {
    question: "What epithet did Samprati earn due to his fervent patronage of Jainism?",
    options: ["Jain Alexander", "Jain Ashoka", "Jain Vikramaditya", "Jain Mauryan"],
    answerIndex: 1
  },
  {
    question: "What is the primary source of information about Rudradaman I's reign?",
    options: ["Nashik prashasti", "Allahabad Pillar inscription", "Hathigumpha inscription", "Junagadh rock inscription"],
    answerIndex: 3
  },
  {
    question: "Who is credited as the true founder of the Gupta Empire?",
    options: ["Samudragupta", "Chandragupta I", "Chandragupta II", "Kumaragupta"],
    answerIndex: 1
  },
  {
    question: "Which ruler was called the 'Napoleon of India'?",
    options: ["Chandragupta I", "Samudragupta", "Chandragupta II", "Ashoka"],
    answerIndex: 1
  }
];

const XP_PER_CORRECT = 50;

interface QuizProps {
  standalone?: boolean;
}

const Quiz: React.FC<QuizProps> = ({ standalone = false }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useLocalStorage('aryavarta_xp', 0);

  const question = quizQuestions[currentQuestion];
  const isLastQuestion = currentQuestion === quizQuestions.length - 1;

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    setShowResult(true);

    if (answerIndex === question.answerIndex) {
      setScore(prev => prev + 1);
      setXp(prev => prev + XP_PER_CORRECT);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      setQuizComplete(true);
    } else {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizComplete(false);
    setScore(0);
  };

  const progressPercent = ((currentQuestion + 1) / quizQuestions.length) * 100;

  if (quizComplete) {
    return (
      <div className={`${standalone ? 'max-w-4xl mx-auto my-12 px-4' : ''}`}>
        <div className="glass-morphism rounded-2xl p-8 text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="text-3xl font-bold text-secondary mb-4">
            Quiz Complete!
          </h2>
          <div className="text-xl text-text-light/90 mb-6">
            <p>Your Score: <span className="text-secondary font-bold">{score}</span> out of {quizQuestions.length}</p>
            <p className="mt-2">Total XP Earned: <span className="text-secondary font-bold">{score * XP_PER_CORRECT}</span></p>
            <p className="mt-1">Total XP: <span className="text-secondary font-bold">{xp}</span></p>
          </div>

          <div className="space-y-4">
            <div className="text-lg">
              {score === quizQuestions.length && (
                <p className="text-green-400 font-semibold">Perfect Score! 🏆</p>
              )}
              {score >= quizQuestions.length * 0.8 && score < quizQuestions.length && (
                <p className="text-secondary font-semibold">Excellent Work! ⭐</p>
              )}
              {score >= quizQuestions.length * 0.6 && score < quizQuestions.length * 0.8 && (
                <p className="text-yellow-400 font-semibold">Good Job! 👍</p>
              )}
              {score < quizQuestions.length * 0.6 && (
                <p className="text-text-light/80">Keep Learning! 📚</p>
              )}
            </div>

            <button
              onClick={resetQuiz}
              className="px-6 py-3 bg-secondary text-primary font-semibold rounded-lg hover:bg-secondary/80 transition-colors"
            >
              Take Quiz Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${standalone ? 'max-w-4xl mx-auto my-12 px-4' : ''}`}>
      <div className="glass-morphism rounded-2xl p-6">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-text-light/80 text-sm">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </span>
            <span className="text-text-light/80 text-sm">
              XP: {xp}
            </span>
          </div>
          <div className="w-full bg-card-bg rounded-full h-3">
            <div
              className="bg-gradient-to-r from-secondary to-primary h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-secondary mb-6">
            {question.question}
          </h3>

          <div className="space-y-3">
            {question.options.map((option, index) => {
              let buttonClass = "w-full p-4 text-left rounded-lg border-2 transition-all duration-300 ";

              if (selectedAnswer === null) {
                buttonClass += "border-secondary/30 bg-card-bg hover:border-secondary hover:bg-secondary/10 cursor-pointer";
              } else {
                if (index === question.answerIndex) {
                  buttonClass += "border-green-500 bg-green-500/20 text-green-300";
                } else if (index === selectedAnswer) {
                  buttonClass += "border-red-500 bg-red-500/20 text-red-300";
                } else {
                  buttonClass += "border-gray-500/30 bg-gray-500/10 text-text-light/60";
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={selectedAnswer !== null}
                  className={buttonClass}
                >
                  <span className="font-medium mr-3">
                    {String.fromCharCode(65 + index)})
                  </span>
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback */}
        {showResult && (
          <div className="mb-6 p-4 rounded-lg">
            {selectedAnswer === question.answerIndex ? (
              <div className="text-green-300">
                <p className="font-semibold text-lg">Correct! 🎉</p>
                <p className="text-sm">+{XP_PER_CORRECT} XP earned!</p>
              </div>
            ) : (
              <div className="text-red-300">
                <p className="font-semibold text-lg">Incorrect</p>
                <p className="text-sm">
                  The correct answer was: {String.fromCharCode(65 + question.answerIndex)}) {question.options[question.answerIndex]}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Next Button */}
        {showResult && (
          <div className="text-center">
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-secondary text-primary font-semibold rounded-lg hover:bg-secondary/80 transition-colors"
            >
              {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
