// components/Quiz/EraResultsModal.tsx - THEMED ERA RESULTS MODAL
import React from "react";
import { QuizResult, Question } from "../../types/quiz";
import { EraType, ERAS } from "../../data/quizData";

interface EraResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  results: QuizResult & { passed: boolean; nextEraUnlocked: EraType | null };
  questions: Question[];
  userAnswers: (number | null)[];
  onRestart: () => void;
  eraData: { name: string; period: string; icon: string };
}

export const EraResultsModal: React.FC<EraResultsModalProps> = ({
  isOpen,
  onClose,
  results,
  questions,
  userAnswers,
  onRestart,
  eraData,
}) => {
  if (!isOpen) return null;

  const getGradeInfo = (percentage: number, passed: boolean) => {
    if (passed) {
      if (percentage >= 90)
        return {
          grade: "A+",
          color: "text-secondary",
          message: "Outstanding Scholar! 🌟",
        };
      if (percentage >= 80)
        return {
          grade: "A",
          color: "text-secondary",
          message: "Excellent Knowledge! 🎉",
        };
      return { grade: "B", color: "text-blue-400", message: "Well Done! 👏" };
    } else {
      return {
        grade: "C",
        color: "text-red-400",
        message: "Study More! 📚",
      };
    }
  };

  const gradeInfo = getGradeInfo(results.percentage, results.passed);
  const timeFormatted =
    Math.floor(results.timeUsed / 60) +
    ":" +
    (results.timeUsed % 60).toFixed(0).padStart(2, "0");

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-bg-gradient-1 to-bg-gradient-2 border border-secondary/30 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div
          className={`bg-gradient-to-r ${
            results.passed
              ? "from-secondary/80 to-secondary"
              : "from-red-500/80 to-red-500"
          } text-text-light p-6 rounded-t-xl border-b border-secondary/20`}
        >
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold mb-2 flex items-center">
                {eraData.icon} {eraData.name} Complete!
              </h2>
              <p className="text-text-light/90 text-lg">{gradeInfo.message}</p>
              {results.passed && results.nextEraUnlocked && (
                <div className="mt-2 bg-white/20 rounded-lg px-3 py-1 inline-block">
                  <p className="text-sm">
                    🔓 {ERAS[results.nextEraUnlocked].name} Unlocked!
                  </p>
                </div>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-text-light/80 hover:bg-white/20 p-2 rounded-lg transition-colors"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Score Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-card-bg border border-secondary/20 p-4 rounded-lg text-center backdrop-blur-sm">
              <div className={`text-3xl font-bold ${gradeInfo.color}`}>
                {gradeInfo.grade}
              </div>
              <div className="text-text-light/70 text-sm">Grade</div>
            </div>
            <div className="bg-card-bg border border-secondary/20 p-4 rounded-lg text-center backdrop-blur-sm">
              <div className="text-3xl font-bold text-secondary">
                {results.correctAnswers}/{results.totalQuestions}
              </div>
              <div className="text-text-light/70 text-sm">Correct</div>
            </div>
            <div className="bg-card-bg border border-secondary/20 p-4 rounded-lg text-center backdrop-blur-sm">
              <div className="text-3xl font-bold text-accent">
                {Math.round(results.percentage)}%
              </div>
              <div className="text-text-light/70 text-sm">Score</div>
            </div>
            <div className="bg-card-bg border border-secondary/20 p-4 rounded-lg text-center backdrop-blur-sm">
              <div className="text-3xl font-bold text-primary">
                {timeFormatted}
              </div>
              <div className="text-text-light/70 text-sm">Time</div>
            </div>
          </div>

          {/* Pass/Fail Status */}
          <div
            className={`mb-8 p-4 rounded-lg border-l-4 ${
              results.passed
                ? "bg-secondary/10 border-secondary"
                : "bg-red-900/20 border-red-500"
            }`}
          >
            <div className="flex items-center">
              <span className="text-2xl mr-3">
                {results.passed ? "🎉" : "💪"}
              </span>
              <div>
                <h3
                  className={`text-lg font-bold ${
                    results.passed ? "text-secondary" : "text-red-400"
                  }`}
                >
                  {results.passed
                    ? `${eraData.name} Era Mastered!`
                    : `Keep Learning ${eraData.name} Era`}
                </h3>
                <p className="text-text-light/80 text-sm">
                  {results.passed
                    ? `You scored ${Math.round(
                        results.percentage
                      )}% (40% needed to pass)`
                    : `You scored ${Math.round(
                        results.percentage
                      )}% (40% needed to pass) - Try again!`}
                </p>
              </div>
            </div>
          </div>

          {/* Question Review */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-text-light mb-4">
              📝 Question Review
            </h3>
            <div className="space-y-4">
              {questions.map((question, index) => {
                const userAnswer = userAnswers[index];
                const isCorrect = userAnswer === question.correctAnswer;
                const wasAnswered = userAnswer !== null;

                return (
                  <div
                    key={question.id}
                    className={`p-4 rounded-lg border-l-4 bg-card-bg backdrop-blur-sm ${
                      isCorrect
                        ? "border-secondary bg-secondary/5"
                        : wasAnswered
                        ? "border-red-500 bg-red-900/10"
                        : "border-primary/50 bg-primary/5"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-sm font-medium text-text-light/70">
                            Q{index + 1}
                          </span>
                          <span
                            className={`text-xl ${
                              isCorrect
                                ? "text-secondary"
                                : wasAnswered
                                ? "text-red-400"
                                : "text-text-light/40"
                            }`}
                          >
                            {isCorrect ? "✓" : wasAnswered ? "✗" : "○"}
                          </span>
                        </div>
                        <p className="font-medium text-text-light mb-2">
                          {question.question}
                        </p>
                      </div>
                    </div>

                    <div className="text-sm text-text-light/80 bg-primary/10 border border-primary/20 p-2 rounded">
                      <div className="flex justify-between">
                        <span>
                          <strong>Your Answer:</strong>{" "}
                          {wasAnswered
                            ? question.options[userAnswer!]
                            : "No answer"}
                        </span>
                        <span>
                          <strong>Correct:</strong>{" "}
                          {question.options[question.correctAnswer]}
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 text-sm text-text-light/70 bg-secondary/5 border border-secondary/20 p-2 rounded">
                      <strong className="text-secondary">Explanation:</strong>{" "}
                      {question.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {results.passed ? (
              <button
                onClick={onClose}
                className="bg-secondary hover:bg-secondary/90 text-primary px-6 py-3 rounded-lg font-medium transition-colors shadow-lg"
              >
                🎉 Continue to Next Era
              </button>
            ) : (
              <button
                onClick={onRestart}
                className="bg-secondary hover:bg-secondary/90 text-primary px-6 py-3 rounded-lg font-medium transition-colors shadow-lg"
              >
                🔄 Try Again
              </button>
            )}

            <button
              onClick={onClose}
              className="bg-primary/20 border border-primary/40 hover:bg-primary/30 text-text-light px-6 py-3 rounded-lg font-medium transition-colors"
            >
              ← Back to Era Selection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
