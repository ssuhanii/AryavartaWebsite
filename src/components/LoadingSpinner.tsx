import React from 'react';

interface LoadingSpinnerProps {
  visible: boolean;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ visible }) => {
  if (!visible) return null;

  return (
    <div className="text-center py-8">
      <div className="inline-block w-12 h-12 border-3 border-secondary/20 border-t-secondary rounded-full animate-spin mb-4"></div>
      <p className="text-text-light/80">Loading historical data...</p>
    </div>
  );
};

export default LoadingSpinner;
