import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scroll, Sparkles, Trophy, Book, X } from "lucide-react";

interface Fact {
  id: number;
  icon: React.ReactNode;
  text: string;
  color: string;
}

interface FloatingFactsProps {
  position?: "left" | "right";
}

const FloatingFacts: React.FC<FloatingFactsProps> = ({
  position = "right",
}) => {
  const [selectedFact, setSelectedFact] = useState<Fact | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const facts: Fact[] = [
    {
      id: 1,
      icon: <Scroll className="w-5 h-5" />,
      text: "Chandragupta Maurya's empire was the first to unite most of India!",
      color: "from-amber-400 to-orange-500",
    },
    {
      id: 2,
      icon: <Trophy className="w-5 h-5" />,
      text: "Chola Navy was so powerful, they conquered parts of Southeast Asia!",
      color: "from-blue-400 to-indigo-500",
    },
    {
      id: 3,
      icon: <Book className="w-5 h-5" />,
      text: "Aryabhata calculated π (pi) accurately to 4 decimal places in 499 CE!",
      color: "from-green-400 to-emerald-500",
    },
    {
      id: 4,
      icon: <Sparkles className="w-5 h-5" />,
      text: "Ancient Indian metallurgists created the rust-resistant Iron Pillar of Delhi!",
      color: "from-purple-400 to-pink-500",
    },
  ];

  const currentFact = facts[currentIndex];

  const handleClick = () => {
    setSelectedFact(currentFact);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % facts.length);
    }, 300);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ x: position === "right" ? 100 : -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        onClick={handleClick}
        className={`fixed ${
          position === "right" ? "right-6" : "left-6"
        } bottom-24 z-40 w-16 h-16 rounded-full bg-gradient-to-br ${
          currentFact.color
        } shadow-2xl flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform`}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        >
          {currentFact.icon}
        </motion.div>

        {/* Pulse Ring */}
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`absolute inset-0 rounded-full bg-gradient-to-br ${currentFact.color}`}
        />
      </motion.button>

      {/* Fact Modal */}
      <AnimatePresence>
        {selectedFact && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedFact(null)}
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8, rotate: 10 }}
              className={`relative bg-gradient-to-br ${selectedFact.color} rounded-2xl p-6 max-w-sm w-full shadow-2xl`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedFact(null)}
                className="absolute top-3 right-3 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 text-white" />
              </button>

              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  {selectedFact.icon}
                </div>
                <h3 className="text-lg font-bold text-white">
                  Historical Fact!
                </h3>
              </div>

              <p className="text-white leading-relaxed">{selectedFact.text}</p>

              <div className="mt-4 text-white/70 text-xs text-center">
                Click anywhere to close • Click the button for more facts!
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingFacts;
