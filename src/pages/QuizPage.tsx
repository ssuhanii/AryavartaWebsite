// pages/QuizPage.tsx - ERA SELECTION SYSTEM

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  EraType,
  ERAS,
  getEraProgress,
  isEraUnlocked,
  resetAllProgress,
} from "../data/quizData";
import { EraQuiz } from "../components/Quiz/EraQuiz";

const QuizPage: React.FC = () => {
  const [selectedEra, setSelectedEra] = useState<EraType | null>(null);
  const eraProgress = getEraProgress();

  // If an era is selected, show the quiz
  if (selectedEra) {
    return <EraQuiz era={selectedEra} onBack={() => setSelectedEra(null)} />;
  }

  // Show era selection screen
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-text-dark mb-4">
            🏛️ Aryavarta Knowledge Quest
          </h1>
          <p className="text-lg text-text-dark/80 mb-2">
            Master the history of Bharatvarsha through progressive era-based
            quizzes
          </p>
          <p className="text-text-dark/70">
            Complete each era with 40% score to unlock the next era
          </p>
        </motion.div>

        {/* Era Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {(Object.keys(ERAS) as EraType[]).map((era, index) => {
            const eraData = ERAS[era];
            const progress = eraProgress[era];
            const isUnlocked = isEraUnlocked(era);
            const isCompleted = progress?.completed || false;
            const attempts = progress?.attempts || 0;
            const bestScore = progress?.bestScore || 0;
            const totalQuestions = eraData.questions.length;

            return (
              <motion.div
                key={era}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() =>
                  isUnlocked &&
                  eraData.questions.length > 0 &&
                  setSelectedEra(era)
                }
                className={`glass-morphism rounded-xl p-6 border-2 transition-all ${
                  isUnlocked && eraData.questions.length > 0
                    ? "border-temple-gold/30 hover:border-temple-gold cursor-pointer card-hover"
                    : "border-gray-400/30 opacity-60 cursor-not-allowed"
                }`}
              >
                {/* Lock/Complete Status */}
                <div className="flex justify-between items-start mb-4">
                  <div className="text-4xl">{eraData.icon}</div>
                  <div>
                    {!isUnlocked && (
                      <span className="px-3 py-1 bg-gray-500/20 text-gray-600 rounded-full text-xs font-semibold">
                        🔒 Locked
                      </span>
                    )}
                    {isCompleted && (
                      <span className="px-3 py-1 bg-emerald-green/20 text-emerald-green rounded-full text-xs font-semibold">
                        ✅ Completed
                      </span>
                    )}
                  </div>
                </div>

                {/* Era Info */}
                <h3 className="text-2xl font-bold text-text-dark mb-2">
                  {eraData.name}
                </h3>
                <p className="text-text-dark/70 text-sm mb-2">
                  {eraData.period}
                </p>
                <p className="text-text-dark/60 text-sm mb-4">
                  {eraData.description}
                </p>

                {/* Quiz Stats */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-dark/70 font-medium">
                      Questions:
                    </span>
                    <span className="text-text-dark font-bold">
                      {totalQuestions}
                    </span>
                  </div>
                  {attempts > 0 && (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-text-dark/70 font-medium">
                          Best Score:
                        </span>
                        <span className="text-text-dark font-bold">
                          {bestScore}/{totalQuestions}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-text-dark/70 font-medium">
                          Attempts:
                        </span>
                        <span className="text-text-dark font-bold">
                          {attempts}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* Progress Bar */}
                {attempts > 0 && (
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-text-dark/70 mb-1">
                      <span>Progress</span>
                      <span>
                        {Math.round((bestScore / totalQuestions) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-300 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-royal-saffron to-temple-gold h-2 rounded-full transition-all duration-500"
                        style={{
                          width: `${(bestScore / totalQuestions) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    isUnlocked && eraData.questions.length > 0
                      ? "bg-gradient-to-r from-royal-saffron to-temple-gold text-white hover:opacity-90"
                      : "bg-gray-400/30 text-gray-600 cursor-not-allowed"
                  }`}
                  disabled={!isUnlocked || eraData.questions.length === 0}
                >
                  {!isUnlocked
                    ? "🔒 Complete Previous Era"
                    : eraData.questions.length === 0
                    ? "🚧 Coming Soon"
                    : isCompleted
                    ? "🔄 Retake Quiz"
                    : attempts > 0
                    ? "📝 Continue Quiz"
                    : "🚀 Start Quiz"}
                </button>

                {/* Unlock Requirement */}
                {!isUnlocked && eraData.unlockRequirement && (
                  <p className="text-center text-xs text-text-dark/60 mt-3">
                    Complete {ERAS[eraData.unlockRequirement].name} first
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Overall Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-morphism rounded-xl p-8 mb-8 border-2 border-temple-gold/30"
        >
          <h2 className="text-2xl font-bold text-text-dark mb-6 text-center">
            📊 Your Progress
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-royal-saffron mb-2">
                {Object.values(eraProgress).filter((p) => p.completed).length}
              </div>
              <div className="text-text-dark/70 font-medium">
                Eras Completed
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-green mb-2">
                {Object.values(eraProgress).reduce(
                  (total, p) => total + (p.attempts || 0),
                  0
                )}
              </div>
              <div className="text-text-dark/70 font-medium">
                Total Attempts
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-peacock-blue mb-2">
                {Object.values(eraProgress).reduce(
                  (total, p) => total + (p.bestScore || 0),
                  0
                )}
              </div>
              <div className="text-text-dark/70 font-medium">
                Total Correct Answers
              </div>
            </div>
          </div>

          {/* Reset Progress Button */}
          {Object.keys(eraProgress).length > 0 && (
            <div className="text-center mt-6">
              <button
                onClick={() => {
                  if (
                    window.confirm(
                      "Reset all quiz progress? This cannot be undone."
                    )
                  ) {
                    resetAllProgress();
                    window.location.reload();
                  }
                }}
                className="text-red-500 hover:text-red-600 text-sm underline font-medium"
              >
                🔄 Reset All Progress
              </button>
            </div>
          )}
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="glass-morphism rounded-xl p-8 border-2 border-temple-gold/30"
        >
          <h2 className="text-2xl font-bold text-text-dark mb-6 text-center">
            📚 How it Works
          </h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <span className="text-2xl flex-shrink-0">1️⃣</span>
              <p className="text-text-dark/80">
                Start with the Ancient Era - it's always unlocked
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-2xl flex-shrink-0">2️⃣</span>
              <p className="text-text-dark/80">
                Score 40% or higher to unlock the next era
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-2xl flex-shrink-0">3️⃣</span>
              <p className="text-text-dark/80">
                Each quiz has 10 questions with hints available
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-2xl flex-shrink-0">4️⃣</span>
              <p className="text-text-dark/80">
                Retake quizzes anytime to improve your score
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default QuizPage;
