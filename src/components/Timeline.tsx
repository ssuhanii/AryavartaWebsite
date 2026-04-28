import React from "react";
import { motion } from "framer-motion";
import { PeriodKey } from "../types";
import { periodOrder, historicalData } from "../data/historicalData";
import { formatPeriodName } from "../utils";

interface TimelineProps {
  selectedPeriod: PeriodKey | null;
  onPeriodSelect: (period: PeriodKey) => void;
}

const Timeline: React.FC<TimelineProps> = ({
  selectedPeriod,
  onPeriodSelect,
}) => {
  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-bold text-text-dark mb-3">
          Historical Periods
        </h2>
        <p className="text-text-dark/70 text-lg">
          Click on any period to explore the rulers and dynasties of that era
        </p>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-4">
        {periodOrder.map((periodKey, index) => {
          const period = historicalData[periodKey];
          if (!period) return null;

          const isActive = selectedPeriod === periodKey;

          return (
            <motion.button
              key={periodKey}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => onPeriodSelect(periodKey as PeriodKey)}
              className={`
                relative flex-1 min-w-[160px] max-w-[200px] p-6 rounded-xl border-2 
                transition-all duration-300 transform hover:scale-105 hover:-translate-y-2
                ${
                  isActive
                    ? "bg-gradient-to-br from-royal-saffron to-temple-gold border-temple-gold shadow-2xl scale-105"
                    : "glass-morphism border-temple-gold/30 hover:border-temple-gold hover:shadow-xl"
                }
              `}
            >
              <div className="text-center">
                <h3
                  className={`text-xl font-bold mb-2 ${
                    isActive ? "text-white" : "text-text-dark"
                  }`}
                >
                  {formatPeriodName(periodKey)}
                </h3>
                <p
                  className={`text-sm font-medium ${
                    isActive ? "text-white/90" : "text-text-dark/70"
                  }`}
                >
                  {period.years}
                </p>
              </div>

              {/* Active Indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-white rounded-full"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
