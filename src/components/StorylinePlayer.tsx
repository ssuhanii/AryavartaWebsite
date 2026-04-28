import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Volume2,
  VolumeX,
  SkipForward,
  SkipBack,
  CheckCircle,
} from "lucide-react";
import { StorylineEpisode } from "../data/storylineData";
import { useSpeech } from "../hooks/useSpeech";

interface StorylinePlayerProps {
  episode: StorylineEpisode;
  onClose: () => void;
  onComplete: () => void;
}

const StorylinePlayer: React.FC<StorylinePlayerProps> = ({
  episode,
  onClose,
  onComplete,
}) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [isNarrating, setIsNarrating] = useState(true);
  const [progress, setProgress] = useState(0);
  const { speak, cancel } = useSpeech();

  const sections = episode.sections || [
    {
      text: episode.narration,
      image: episode.mediaUrl,
    },
  ];

  useEffect(() => {
    if (isNarrating && sections[currentSection]) {
      speak(sections[currentSection].text);
    }
    return () => cancel();
  }, [currentSection, isNarrating]);

  const handleNext = () => {
    cancel();
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
      setProgress(((currentSection + 2) / sections.length) * 100);
    } else {
      onComplete();
      onClose();
    }
  };

  const handlePrevious = () => {
    cancel();
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
      setProgress((currentSection / sections.length) * 100);
    }
  };

  const toggleNarration = () => {
    if (isNarrating) {
      cancel();
    } else {
      speak(sections[currentSection].text);
    }
    setIsNarrating(!isNarrating);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-6xl bg-gradient-to-br from-bg-gradient-1 to-bg-gradient-2 rounded-2xl shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-all"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Progress Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-white/20">
            <motion.div
              className="h-full bg-gradient-to-r from-royal-saffron to-temple-gold"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-8 p-8 mt-8">
            {/* Media Section */}
            <div className="relative rounded-xl overflow-hidden bg-black/20 h-96">
              {episode.mediaType === "video" ? (
                <video
                  src={episode.mediaUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    console.error("Video failed to load:", episode.mediaUrl);
                    e.currentTarget.style.display = "none";
                  }}
                >
                  <source src={episode.mediaUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-royal-saffron/20 to-temple-gold/20">
                  {sections[currentSection]?.image ? (
                    <img
                      src={sections[currentSection].image}
                      alt={episode.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <div className="text-center p-8">
                      <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-royal-saffron to-temple-gold flex items-center justify-center">
                        <span className="text-4xl">🏛️</span>
                      </div>
                      <p className="text-text-dark/60">Episode Illustration</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Text Section */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-4 py-1 bg-royal-saffron/20 text-royal-saffron rounded-full text-sm font-semibold">
                    {episode.period}
                  </span>
                  <span className="text-text-dark/60 text-sm">
                    Section {currentSection + 1} of {sections.length}
                  </span>
                </div>

                <h2 className="text-3xl font-bold text-text-dark mb-4">
                  {episode.title}
                </h2>

                <div className="prose prose-lg max-w-none">
                  <p className="text-text-dark/80 leading-relaxed mb-6 max-h-64 overflow-y-auto">
                    {sections[currentSection]?.text || episode.narration}
                  </p>
                </div>

                {/* Key Points */}
                {episode.keyPoints && episode.keyPoints.length > 0 && (
                  <div className="mt-6 space-y-2">
                    <h3 className="text-lg font-semibold text-text-dark mb-3">
                      Key Points:
                    </h3>
                    {episode.keyPoints.slice(0, 3).map((point, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <CheckCircle className="w-5 h-5 text-emerald-green mt-0.5 flex-shrink-0" />
                        <span className="text-text-dark/70 text-sm">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-temple-gold/20">
                <button
                  onClick={handlePrevious}
                  disabled={currentSection === 0}
                  className="px-4 py-2 bg-temple-gold/20 hover:bg-temple-gold/30 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg flex items-center space-x-2 transition-all text-text-dark"
                >
                  <SkipBack className="w-5 h-5" />
                  <span>Previous</span>
                </button>

                <button
                  onClick={toggleNarration}
                  className="w-12 h-12 bg-royal-saffron hover:bg-royal-saffron/80 rounded-full flex items-center justify-center transition-all"
                >
                  {isNarrating ? (
                    <Volume2 className="w-6 h-6 text-white" />
                  ) : (
                    <VolumeX className="w-6 h-6 text-white" />
                  )}
                </button>

                <button
                  onClick={handleNext}
                  className="px-4 py-2 bg-gradient-to-r from-royal-saffron to-temple-gold hover:opacity-90 text-white rounded-lg flex items-center space-x-2 transition-all"
                >
                  <span>
                    {currentSection === sections.length - 1
                      ? "Complete"
                      : "Next"}
                  </span>
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default StorylinePlayer;
