import React from "react";
import { motion } from "framer-motion";
import { RulerTile } from "../types";
import { rulerList } from "../data/rulerList";

interface RulerTilesProps {
  onRulerSelect: (ruler: RulerTile) => void;
}

const RulerTiles: React.FC<RulerTilesProps> = ({ onRulerSelect }) => {
  // Helper function to get image path
  const getImagePath = (imageName: string): string => {
    return `/assets/${imageName}`;
  };

  // Check if image exists/is valid
  const hasValidImage = (imageName: string | undefined): boolean => {
    return Boolean(imageName && imageName.trim() !== "");
  };

  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-text-dark mb-4">
          Featured Rulers & Dynasties
        </h2>
        <p className="text-text-dark/70 text-lg">
          Explore the great leaders who shaped ancient India
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {rulerList.map((ruler, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            onClick={() => onRulerSelect(ruler)}
            className="glass-morphism rounded-xl p-6 text-center cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl group border-2 border-temple-gold/20 hover:border-temple-gold"
          >
            {/* Image Container */}
            <div className="relative w-28 h-28 mx-auto mb-4">
              {hasValidImage(ruler.image) ? (
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-temple-gold/30 group-hover:border-temple-gold transition-all">
                  <img
                    src={getImagePath(ruler.image)}
                    alt={ruler.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      // Fallback to emoji if image fails
                      e.currentTarget.style.display = "none";
                      const parent = e.currentTarget.parentElement;
                      if (parent) {
                        parent.innerHTML =
                          '<div class="w-full h-full flex items-center justify-center text-5xl bg-gradient-to-br from-royal-saffron to-temple-gold rounded-full">👑</div>';
                      }
                    }}
                  />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-5xl bg-gradient-to-br from-royal-saffron to-temple-gold rounded-full border-4 border-temple-gold/30 group-hover:border-temple-gold transition-all">
                  👑
                </div>
              )}
            </div>

            {/* Name */}
            <h3 className="text-xl font-bold text-text-dark mb-2 group-hover:text-royal-saffron transition-colors">
              {ruler.name}
            </h3>

            {/* Dynasty */}
            <p className="text-sm text-text-dark/70 mb-2 font-medium">
              {ruler.dynasty}
            </p>

            {/* Period & Region */}
            <div className="flex flex-wrap gap-2 justify-center mt-3">
              <span className="px-3 py-1 bg-royal-saffron/20 text-royal-saffron rounded-full text-xs font-semibold">
                {ruler.period}
              </span>
              <span className="px-3 py-1 bg-emerald-green/20 text-emerald-green rounded-full text-xs font-semibold">
                {ruler.region}
              </span>
            </div>

            {/* Hover Indicator */}
            <div className="mt-4 text-temple-gold opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
              Click to learn more →
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default RulerTiles;
