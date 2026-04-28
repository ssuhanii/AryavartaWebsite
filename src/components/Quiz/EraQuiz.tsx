// components/Quiz/EraQuiz.tsx - INDIVIDUAL ERA QUIZ COMPONENT
import React, { useState } from "react";
import { EraType } from "../../data/quizData";
import { useEraQuiz } from "../../hooks/useEraQuiz";
import { QuestionCard } from "./QuestionCard";
import { EraResultsModal } from "./EraResultsModal";

interface EraQuizProps {
  era: EraType;
  onBack: () => void;
}

export const EraQuiz: React.FC<EraQuizProps> = ({ era, onBack }) => {
  const [showResults, setShowResults] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const {
    quizState,
    quizConfig,
    eraData,
    startQuiz,
    answerQuestion,
    showHint,
    handleNextQuestion,
    calculateResults,
    resetQuiz,
    isUnlocked,
    currentQuestion,
    progress,
    isAnswered,
  } = useEraQuiz(era);

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-bg-gradient-1 to-bg-gradient-2 flex items-center justify-center p-4">
        <div className="glass-morphism border-2 border-red-500/30 rounded-2xl shadow-xl max-w-2xl w-full p-8 text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h1 className="text-3xl font-bold text-text-dark mb-4">
            Era Locked!
          </h1>
          <p className="text-text-dark/80 text-lg mb-6">
            You need to complete the previous era first to unlock {eraData.name}
            .
          </p>
          <button
            onClick={onBack}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            ← Back to Era Selection
          </button>
        </div>
      </div>
    );
  }

  const handleAnswer = (answerIndex: number) => {
    answerQuestion(answerIndex);
    setShowExplanation(true);
  };

  const handleNext = () => {
    console.log("🔄 HandleNext called");
    setShowExplanation(false);

    // Check if this is the last question
    if (quizState.currentQuestionIndex >= quizState.questions.length - 1) {
      console.log("🏁 Last question - completing quiz");
      handleNextQuestion();
      setTimeout(() => {
        console.log("📊 Showing results modal");
        setShowResults(true);
      }, 100);
    } else {
      console.log("➡️ Moving to next question");
      handleNextQuestion();
    }
  };

  const handleRestart = () => {
    setShowResults(false);
    setShowExplanation(false);
    resetQuiz();
  };

  const handleCloseResults = () => {
    setShowResults(false);
    setShowExplanation(false);
    onBack();
  };

  // Quiz start screen
  if (!quizState.isStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-bg-gradient-1 to-bg-gradient-2 flex items-center justify-center p-4">
        <div className="glass-morphism border-2 border-temple-gold/30 rounded-2xl shadow-xl max-w-2xl w-full p-8 text-center">
          <div className="mb-8">
            <button
              onClick={onBack}
              className="absolute top-4 left-4 text-text-dark/70 hover:text-royal-saffron p-2 rounded-lg transition-colors"
            >
              ← Back
            </button>

            <div className="text-6xl mb-4">{eraData.icon}</div>
            <h1 className="text-3xl font-bold text-text-dark mb-4">
              {eraData.name} Quiz
            </h1>
            <p className="text-royal-saffron text-lg mb-2 font-semibold">
              {eraData.period}
            </p>
            <p className="text-text-dark/80 text-lg mb-6">
              {eraData.description}
            </p>
          </div>

          <div className="bg-royal-saffron/10 border-2 border-royal-saffron/30 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-semibold text-text-dark mb-4">
              Quiz Details
            </h2>
            <div className="grid grid-cols-2 gap-4 text-left">
              <div className="flex items-center">
                <span className="text-royal-saffron mr-2">📚</span>
                <span className="text-text-dark/90">
                  <strong className="text-royal-saffron">
                    {eraData.questions.length}
                  </strong>{" "}
                  Questions
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-royal-saffron mr-2">🎯</span>
                <span className="text-text-dark/90">
                  <strong className="text-royal-saffron">40%</strong> to pass
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-royal-saffron mr-2">💡</span>
                <span className="text-text-dark/90">Hints available</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <button
              onClick={startQuiz}
              className="bg-gradient-to-r from-royal-saffron to-temple-gold hover:opacity-90 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-200 transform hover:scale-105 w-full shadow-lg"
            >
              🚀 Start {eraData.name} Quiz
            </button>

            <button
              onClick={onBack}
              className="glass-morphism border-2 border-temple-gold/30 hover:border-temple-gold text-text-dark font-bold py-3 px-6 rounded-xl transition-all duration-200 w-full"
            >
              ← Choose Different Era
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz in progress
  if (!quizState.isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-bg-gradient-1 to-bg-gradient-2 p-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="mb-4 text-text-dark/70 hover:text-royal-saffron p-2 rounded-lg transition-colors font-medium"
          >
            ← Back to Era Selection
          </button>

          {/* Era Header */}
          <div className="glass-morphism border-2 border-temple-gold/20 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <span className="text-2xl mr-3">{eraData.icon}</span>
                <div>
                  <h2 className="text-xl font-bold text-text-dark">
                    {eraData.name}
                  </h2>
                  <p className="text-royal-saffron text-sm font-semibold">
                    {eraData.period}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-text-dark/80">
                  Question {quizState.currentQuestionIndex + 1} of{" "}
                  {quizState.questions.length}
                </span>
                <div className="text-sm font-bold text-emerald-green">
                  Score: {quizState.score}
                </div>
              </div>
            </div>

            <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-royal-saffron to-temple-gold transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              >
                <div className="h-full bg-gradient-to-r from-transparent to-white opacity-20 animate-pulse"></div>
              </div>
            </div>

            <div className="flex justify-between text-xs text-text-dark/60 mt-2">
              <span>Start</span>
              <span>{Math.round(progress)}% Complete</span>
              <span>Finish</span>
            </div>
          </div>

          {currentQuestion && (
            <>
              <QuestionCard
                question={currentQuestion}
                selectedAnswer={
                  quizState.userAnswers[quizState.currentQuestionIndex]
                }
                onAnswer={handleAnswer}
                showHint={quizState.showHint}
                onShowHint={showHint}
                enableHints={quizConfig.enableHints}
                timeRemaining={quizState.timeRemaining}
                enableTimer={quizConfig.enableTimer}
                isAnswered={isAnswered}
              />

              {/* Explanation and Next Button */}
              {showExplanation && isAnswered && (
                <div className="mt-6 glass-morphism border-2 border-temple-gold/30 rounded-xl shadow-lg p-6">
                  <div className="border-l-4 border-royal-saffron bg-royal-saffron/10 p-4 rounded">
                    <div className="flex items-start">
                      <span className="text-royal-saffron mr-3 text-xl">
                        💡
                      </span>
                      <div className="flex-1">
                        <h4 className="text-royal-saffron font-medium mb-2">
                          Explanation
                        </h4>
                        <p className="text-text-dark/90">
                          {currentQuestion.explanation}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 text-center">
                    <button
                      onClick={handleNext}
                      className="bg-gradient-to-r from-royal-saffron to-temple-gold hover:opacity-90 text-white px-8 py-3 rounded-lg font-medium transition-colors inline-flex items-center shadow-lg"
                    >
                      {quizState.currentQuestionIndex >=
                      quizState.questions.length - 1 ? (
                        <>
                          Complete Quiz
                          <span className="ml-2">🏆</span>
                        </>
                      ) : (
                        <>
                          Next Question
                          <span className="ml-2">➡️</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  }

  // Quiz completed
  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-gradient-1 to-bg-gradient-2 flex items-center justify-center p-4">
      <div className="glass-morphism border-2 border-temple-gold/30 rounded-2xl shadow-xl max-w-2xl w-full p-8 text-center">
        <div className="mb-8">
          <div className="text-6xl mb-4">🏆</div>
          <h1 className="text-3xl font-bold text-text-dark mb-4">
            {eraData.name} Quiz Complete!
          </h1>
          <p className="text-text-dark/80 text-lg mb-6">
            Well done, scholar! Click below to see your results and unlock
            progress.
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => setShowResults(true)}
            className="bg-gradient-to-r from-royal-saffron to-temple-gold hover:opacity-90 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-200 transform hover:scale-105 w-full shadow-lg"
          >
            📊 View Results & Unlock Status
          </button>

          <button
            onClick={handleRestart}
            className="glass-morphism border-2 border-temple-gold/30 hover:border-temple-gold text-text-dark font-bold py-3 px-6 rounded-xl transition-all duration-200 w-full"
          >
            🔄 Retake Quiz
          </button>

          <button
            onClick={onBack}
            className="text-text-dark/70 hover:text-royal-saffron text-sm underline font-medium"
          >
            ← Back to Era Selection
          </button>
        </div>
      </div>

      <EraResultsModal
        isOpen={showResults}
        onClose={handleCloseResults}
        results={calculateResults()}
        questions={quizState.questions}
        userAnswers={quizState.userAnswers}
        onRestart={handleRestart}
        eraData={eraData}
      />
    </div>
  );
};
