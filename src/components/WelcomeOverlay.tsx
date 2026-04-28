import React from "react";

const WelcomeOverlay: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-bg-gradient-1 to-bg-gradient-2 flex items-center justify-center z-50 animate-fadeOut animation-delay-4000">
      <div className="text-center">
        <h1 className="text-6xl md:text-8xl font-bold text-secondary mb-4 animate-pulse text-shadow-lg">
          आर्यावर्त
        </h1>
        <h2 className="text-3xl md:text-4xl text-text-light/90 mb-2">
          Aryavarta
        </h2>
        <p className="text-xl text-text-light/70">
          Discover the Rich Cultural Heritage of Ancient India
        </p>
      </div>
    </div>
  );
};

export default WelcomeOverlay;
