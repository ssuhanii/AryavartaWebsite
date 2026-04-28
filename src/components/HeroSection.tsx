import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  Sparkles,
  Crown,
  Scroll,
  Flame,
  Landmark,
  X,
} from "lucide-react";

interface FloatingElement {
  id: number;
  icon: React.ReactNode;
  position: { top: string; left: string };
  fact: string;
  color: string;
}

const HeroSection: React.FC = () => {
  const [selectedFact, setSelectedFact] = useState<FloatingElement | null>(
    null
  );
  const [clickedElements, setClickedElements] = useState<Set<number>>(
    new Set()
  );

  const floatingElements: FloatingElement[] = [
    {
      id: 1,
      icon: <Crown className="w-6 h-6" />,
      position: { top: "20%", left: "10%" },
      fact: "India had 200+ dynasties ruling different regions over 5000 years!",
      color: "from-yellow-400 to-orange-500",
    },
    {
      id: 2,
      icon: <Scroll className="w-6 h-6" />,
      position: { top: "15%", left: "85%" },
      fact: "The ancient university of Nalanda had 10,000 students from across the world!",
      color: "from-blue-400 to-purple-500",
    },
    {
      id: 3,
      icon: <Flame className="w-6 h-6" />,
      position: { top: "60%", left: "15%" },
      fact: "Ashoka's empire stretched 5,000,000 km² - one of the largest in ancient world!",
      color: "from-red-400 to-pink-500",
    },
    {
      id: 4,
      icon: <Landmark className="w-6 h-6" />,
      position: { top: "70%", left: "80%" },
      fact: "The concept of zero was invented in ancient India around 5th century CE!",
      color: "from-green-400 to-teal-500",
    },
  ];

  const handleElementClick = (element: FloatingElement) => {
    setSelectedFact(element);
    setClickedElements((prev) => new Set(prev).add(element.id));
  };

  return (
    <div className="relative hero-gradient overflow-hidden py-20 sm:py-32">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-indian-pattern"></div>
      </div>

      {/* Interactive Floating Elements */}
      {floatingElements.map((element) => (
        <motion.button
          key={element.id}
          initial={{ scale: 0, rotate: 0 }}
          animate={{
            scale: 1,
            rotate: 360,
            y: [0, -20, 0],
          }}
          transition={{
            scale: { duration: 0.5, delay: element.id * 0.2 },
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
          }}
          whileHover={{ scale: 1.2, rotate: 0 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => handleElementClick(element)}
          className={`absolute w-16 h-16 rounded-full bg-gradient-to-br ${element.color} shadow-2xl flex items-center justify-center text-white cursor-pointer z-10 hover:shadow-3xl transition-shadow`}
          style={element.position}
        >
          {element.icon}
          {!clickedElements.has(element.id) && (
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full"
            />
          )}
        </motion.button>
      ))}

      {/* Fact Modal */}
      <AnimatePresence>
        {selectedFact && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedFact(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className={`relative bg-gradient-to-br ${selectedFact.color} rounded-2xl p-8 max-w-md w-full shadow-2xl`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedFact(null)}
                className="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  {selectedFact.icon}
                </div>
                <h3 className="text-xl font-bold text-white">Did You Know?</h3>
              </div>

              <p className="text-white text-lg leading-relaxed">
                {selectedFact.fact}
              </p>

              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mt-6 text-center text-white/80 text-sm"
              >
                ✨ Click to explore more
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full"
          >
            <Sparkles className="w-4 h-4 text-black" />
            <span className="text-black font-medium text-sm">
              Explore 5000+ Years of History
            </span>
          </motion.div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Journey Through
            <br />
            <span className="inline-block mt-2">Bharat's Glorious Past</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-black/90 max-w-3xl mx-auto leading-relaxed">
            Discover the rich cultural heritage of Ancient India through
            interactive timelines, immersive maps, and captivating stories of
            legendary rulers and dynasties.
          </p>

          {/* Fun Instruction */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-white/80 text-sm"
          >
            💡 Click the floating icons to discover amazing facts!
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 pt-6"
          >
            <a
              href="#timeline"
              className="px-8 py-4 bg-white text-royal-saffron rounded-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Start Exploring
            </a>
            <a
              href="/storyline"
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-royal-saffron transition-all duration-300"
            >
              Watch Stories
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown className="w-6 h-6 text-white" />
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-10 left-10 w-20 h-20 border-4 border-white/20 rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-32 h-32 border-4 border-white/20 rounded-full"
        animate={{
          scale: [1, 1.3, 1],
          rotate: [360, 180, 0],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
    </div>
  );
};

export default HeroSection;
