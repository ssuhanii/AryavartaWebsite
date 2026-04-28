// components/Quiz/ProgressBar.tsx
import React from "react";

interface ProgressBarProps {
  progress: number;
  currentQuestion: number;
  totalQuestions: number;
  score: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  currentQuestion,
  totalQuestions,
  score,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-medium text-gray-600">
          Question {currentQuestion} of {totalQuestions}
        </span>
        <span className="text-sm font-bold text-emerald-600">
          Score: {score}
        </span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        >
          <div className="h-full bg-gradient-to-r from-transparent to-white opacity-20 animate-pulse"></div>
        </div>
      </div>

      <div className="flex justify-between text-xs text-gray-500 mt-2">
        <span>Start</span>
        <span>{Math.round(progress)}% Complete</span>
        <span>Finish</span>
      </div>
    </div>
  );
};
