// components/Quiz/QuestionCard.tsx - COMPLETE FIX
import React, { useEffect, useState } from "react";
import { Question } from "../../types/quiz";

interface QuestionCardProps {
  question: Question;
  selectedAnswer: number | null;
  onAnswer: (answerIndex: number) => void;
  showHint: boolean;
  onShowHint: () => void;
  enableHints: boolean;
  timeRemaining?: number; // Not used anymore
  enableTimer?: boolean; // Will be false
  isAnswered: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedAnswer,
  onAnswer,
  showHint,
  onShowHint,
  enableHints,
  isAnswered,
  // REMOVED timeRemaining, enableTimer - not used
}) => {
  // FIXED: Reset selected option when question changes
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Reset selection when question changes
  useEffect(() => {
    setSelectedOption(selectedAnswer);
  }, [question.id, selectedAnswer]);

  const handleOptionSelect = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    onAnswer(optionIndex);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "text-green-600 bg-green-100";
      case "medium":
        return "text-amber-600 bg-amber-100";
      case "hard":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="glass-morphism rounded-xl shadow-lg p-6 border-2 border-temple-gold/20">
      {/* Header - NO TIMER */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(
              question.difficulty
            )}`}
          >
            {question.difficulty.charAt(0).toUpperCase() +
              question.difficulty.slice(1)}
          </span>
          <span className="text-sm text-text-dark/70 bg-royal-saffron/10 px-3 py-1 rounded-full border border-royal-saffron/30 font-medium">
            {question.category}
          </span>
        </div>
        {/* COMPLETELY REMOVED Timer display */}
      </div>

      {/* Question */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-text-dark mb-4 leading-relaxed">
          {question.question}
        </h2>

        {/* Hint */}
        {enableHints && question.hint && (
          <div className="mb-4">
            {showHint ? (
              <div className="bg-royal-saffron/10 border border-royal-saffron/30 rounded-lg p-3">
                <div className="flex items-start">
                  <span className="text-royal-saffron mr-2 text-lg">💡</span>
                  <span className="text-text-dark text-sm">
                    {question.hint}
                  </span>
                </div>
              </div>
            ) : (
              <button
                onClick={onShowHint}
                disabled={isAnswered}
                className="bg-royal-saffron/20 hover:bg-royal-saffron/30 text-royal-saffron border border-royal-saffron/40 px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                💡 Show Hint (-30 points)
              </button>
            )}
          </div>
        )}
      </div>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedOption === index;
          const isCorrect = index === question.correctAnswer;

          let optionClass =
            "w-full text-left p-4 rounded-lg border-2 transition-all duration-200";

          if (isAnswered) {
            if (isCorrect) {
              optionClass +=
                " border-green-500 bg-green-900/20 text-green-600 font-medium";
            } else if (isSelected && !isCorrect) {
              optionClass +=
                " border-red-500 bg-red-900/20 text-red-600 font-medium";
            } else {
              optionClass +=
                " border-temple-gold/20 bg-white/50 text-text-dark/60";
            }
          } else {
            if (isSelected) {
              optionClass +=
                " border-royal-saffron bg-royal-saffron/10 text-text-dark font-medium transform scale-1.02 shadow-lg";
            } else {
              optionClass +=
                " border-temple-gold/30 bg-white/70 text-text-dark hover:border-royal-saffron/50 hover:bg-royal-saffron/5";
            }
          }

          return (
            <button
              key={index}
              onClick={() => handleOptionSelect(index)}
              disabled={isAnswered}
              className={optionClass}
            >
              <div className="flex items-center">
                <div
                  className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center text-sm font-bold
                    ${
                      isAnswered && isCorrect
                        ? "border-green-500 bg-green-500 text-white"
                        : isAnswered && isSelected && !isCorrect
                        ? "border-red-500 bg-red-500 text-white"
                        : isSelected
                        ? "border-royal-saffron bg-royal-saffron text-white"
                        : "border-temple-gold"
                    }
                  `}
                >
                  {String.fromCharCode(65 + index)}
                </div>
                <span className="flex-1 text-left">{option}</span>
                {isAnswered && isCorrect && (
                  <span className="text-green-500 text-xl ml-2">✓</span>
                )}
                {isAnswered && isSelected && !isCorrect && (
                  <span className="text-red-500 text-xl ml-2">✗</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Points Display */}
      <div className="mt-4 text-center">
        <span className="text-sm text-text-dark/70 bg-temple-gold/10 px-3 py-1 rounded-full border border-temple-gold/20 font-medium">
          {showHint ? Math.floor(question.points * 0.7) : question.points}{" "}
          points available
        </span>
      </div>
    </div>
  );
};
