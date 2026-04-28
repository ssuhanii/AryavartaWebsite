// components/Quiz/ResultsModal.tsx - THEMED VERSION
import React from "react";
import { QuizResult, Question } from "../../types/quiz";

interface ResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  results: QuizResult;
  questions: Question[];
  userAnswers: (number | null)[];
  onRestart: () => void;
}

export const ResultsModal: React.FC<ResultsModalProps> = ({
  isOpen,
  onClose,
  results,
  questions,
  userAnswers,
  onRestart,
}) => {
  if (!isOpen) return null;

  const getGradeInfo = (percentage: number) => {
    if (percentage >= 90)
      return {
        grade: "A+",
        color: "text-emerald-green",
        message: "Outstanding Scholar! 🌟",
      };
    if (percentage >= 80)
      return {
        grade: "A",
        color: "text-emerald-green",
        message: "Excellent Knowledge! 🎉",
      };
    if (percentage >= 70)
      return {
        grade: "B",
        color: "text-blue-400",
        message: "Well Done, Seeker! 👏",
      };
    if (percentage >= 60)
      return {
        grade: "C",
        color: "text-amber-400",
        message: "Good Effort! 👍",
      };
    if (percentage >= 50)
      return {
        grade: "D",
        color: "text-orange-400",
        message: "Keep Learning! 💪",
      };
    return {
      grade: "F",
      color: "text-red-400",
      message: "Study the Puranas! 📚",
    };
  };

  const gradeInfo = getGradeInfo(results.percentage);
  const timeFormatted =
    Math.floor(results.timeUsed / 60) +
    ":" +
    (results.timeUsed % 60).toFixed(0).padStart(2, "0");

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-bg-gradient-1 to-bg-gradient-2 border-2 border-temple-gold/30 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header with your theme */}
        <div className="bg-gradient-to-r from-royal-saffron to-temple-gold text-white p-6 rounded-t-xl border-b border-temple-gold/20">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold mb-2">Quiz Complete! 🏛️</h2>
              <p className="text-white/90">{gradeInfo.message}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:bg-white/20 p-2 rounded-lg transition-colors"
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
          {/* Score Summary with your theme */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="glass-morphism border-2 border-temple-gold/20 p-4 rounded-lg text-center">
              <div className={`text-3xl font-bold ${gradeInfo.color}`}>
                {gradeInfo.grade}
              </div>
              <div className="text-text-dark/70 text-sm">Grade</div>
            </div>
            <div className="glass-morphism border-2 border-temple-gold/20 p-4 rounded-lg text-center">
              <div className="text-3xl font-bold text-royal-saffron">
                {results.score}
              </div>
              <div className="text-text-dark/70 text-sm">Points</div>
            </div>
            <div className="glass-morphism border-2 border-temple-gold/20 p-4 rounded-lg text-center">
              <div className="text-3xl font-bold text-emerald-green">
                {results.correctAnswers}/{results.totalQuestions}
              </div>
              <div className="text-text-dark/70 text-sm">Correct</div>
            </div>
            <div className="glass-morphism border-2 border-temple-gold/20 p-4 rounded-lg text-center">
              <div className="text-3xl font-bold text-peacock-blue">
                {timeFormatted}
              </div>
              <div className="text-text-dark/70 text-sm">Time</div>
            </div>
          </div>

          {/* Performance Chart with your theme */}
          <div className="glass-morphism border-2 border-temple-gold/20 rounded-lg p-4 mb-8">
            <h3 className="text-lg font-semibold text-text-dark mb-4">
              Performance by Category
            </h3>
            <div className="space-y-3">
              {Object.entries(results.categoryBreakdown).map(
                ([category, stats]) => {
                  const percentage = (stats.correct / stats.total) * 100;
                  return (
                    <div key={category}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-text-dark">
                          {category}
                        </span>
                        <span className="text-royal-saffron font-semibold">
                          {stats.correct}/{stats.total} (
                          {Math.round(percentage)}%)
                        </span>
                      </div>
                      <div className="w-full bg-gray-300 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-royal-saffron to-temple-gold h-2 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>

          {/* Question Review with your theme */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-text-dark mb-4">
              Question Review
            </h3>
            <div className="space-y-4">
              {questions.map((question, index) => {
                const userAnswer = userAnswers[index];
                const isCorrect = userAnswer === question.correctAnswer;
                const wasAnswered = userAnswer !== null;

                return (
                  <div
                    key={question.id}
                    className={`p-4 rounded-lg border-l-4 glass-morphism ${
                      isCorrect
                        ? "border-emerald-green bg-emerald-green/5"
                        : wasAnswered
                        ? "border-red-500 bg-red-500/5"
                        : "border-temple-gold/50 bg-temple-gold/5"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-sm font-medium text-text-dark/70">
                            Q{index + 1}
                          </span>
                          <span
                            className={`px-2 py-1 rounded text-xs border ${
                              question.difficulty === "easy"
                                ? "bg-green-100/10 text-green-600 border-green-500/30"
                                : question.difficulty === "medium"
                                ? "bg-amber-100/10 text-amber-600 border-amber-500/30"
                                : "bg-red-100/10 text-red-600 border-red-500/30"
                            }`}
                          >
                            {question.difficulty}
                          </span>
                        </div>
                        <p className="font-medium text-text-dark mb-2">
                          {question.question}
                        </p>
                      </div>
                      <div
                        className={`ml-4 text-2xl ${
                          isCorrect
                            ? "text-emerald-green"
                            : wasAnswered
                            ? "text-red-400"
                            : "text-text-dark/40"
                        }`}
                      >
                        {isCorrect ? "✓" : wasAnswered ? "✗" : "○"}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-3">
                      {question.options.map((option, optIndex) => {
                        const isUserAnswer = userAnswer === optIndex;
                        const isCorrectAnswer =
                          question.correctAnswer === optIndex;

                        return (
                          <div
                            key={optIndex}
                            className={`p-2 rounded text-sm border ${
                              isCorrectAnswer
                                ? "bg-emerald-green/10 text-emerald-green border-emerald-green/30 font-medium"
                                : isUserAnswer
                                ? "bg-red-500/10 text-red-600 border-red-500/30"
                                : "glass-morphism text-text-dark/70 border-temple-gold/20"
                            }`}
                          >
                            <span className="font-medium">
                              {String.fromCharCode(65 + optIndex)}.
                            </span>{" "}
                            {option}
                            {isCorrectAnswer && (
                              <span className="ml-1 text-emerald-green">✓</span>
                            )}
                            {isUserAnswer && !isCorrectAnswer && (
                              <span className="ml-1 text-red-400">✗</span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="text-sm text-text-dark/80 bg-royal-saffron/10 border border-royal-saffron/20 p-2 rounded">
                      <strong className="text-royal-saffron">
                        Explanation:
                      </strong>{" "}
                      {question.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Buttons with your theme */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={onRestart}
              className="bg-gradient-to-r from-royal-saffron to-temple-gold hover:opacity-90 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg"
            >
              🔄 Take Another Quiz
            </button>
            <button
              onClick={onClose}
              className="glass-morphism border-2 border-temple-gold/30 hover:border-temple-gold text-text-dark px-6 py-3 rounded-lg font-medium transition-colors"
            >
              ✨ Close Results
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
