import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Crown, MapPin, Calendar, Volume2, VolumeX } from "lucide-react";
import { RulerTile } from "../types";
import { historicalData } from "../data/historicalData";
import { useSpeech } from "../hooks/useSpeech";

interface RulerModalProps {
  rulers: RulerTile[];
  isOpen: boolean;
  onClose: () => void;
}

const RulerModal: React.FC<RulerModalProps> = ({ rulers, isOpen, onClose }) => {
  const { speak, cancel } = useSpeech();

  // Find detailed ruler info; modified for multiple rulers
  const getDetailedRulerInfo = (rulerTile: RulerTile) => {
    for (const period of Object.values(historicalData)) {
      for (const [state, rulerInfos] of Object.entries(period.rulers)) {
        // rulerInfos is array now, so iterate
        for (const rulerInfo of rulerInfos) {
          if (
            rulerInfo.ruler
              .toLowerCase()
              .includes(rulerTile.name.toLowerCase()) ||
            rulerTile.name.toLowerCase().includes(rulerInfo.ruler.toLowerCase())
          ) {
            return rulerInfo;
          }
        }
      }
    }
    return null;
  };

  useEffect(() => {
    if (isOpen && rulers.length > 0) {
      // Compose speech text for all rulers
      const textToSpeak = rulers
        .map((r) => {
          const detailed = getDetailedRulerInfo(r);
          return detailed
            ? `${detailed.ruler} of the ${
                detailed.dynasty
              } dynasty, ruled from ${
                detailed.period
              }. ${detailed.description.substring(0, 200)}`
            : "";
        })
        .filter(Boolean)
        .join("\n\n");

      speak(textToSpeak);
    }

    return () => {
      cancel();
    };
  }, [isOpen, rulers]);

  if (!isOpen || rulers.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-morphism rounded-2xl shadow-2xl border-2 border-temple-gold/30"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-all shadow-lg"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <div className="p-8">
            {rulers.map((ruler, index) => {
              const detailedInfo = getDetailedRulerInfo(ruler);

              return (
                <div key={index} className="mb-8 last:mb-0">
                  {/* Header */}
                  <div className="flex items-start space-x-6 mb-6">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-temple-gold flex-shrink-0 bg-gradient-to-br from-royal-saffron to-temple-gold">
                      {ruler.image ? (
                        <img
                          src={`/assets/${ruler.image}`}
                          alt={ruler.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl">
                          👑
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      <h2 className="text-3xl font-bold text-text-dark mb-2">
                        {ruler.name}
                      </h2>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="flex items-center space-x-1 px-3 py-1 bg-royal-saffron/20 text-royal-saffron rounded-full text-sm font-semibold">
                          <Crown className="w-4 h-4" />
                          <span>{detailedInfo?.dynasty || ruler.dynasty}</span>
                        </span>
                        <span className="flex items-center space-x-1 px-3 py-1 bg-emerald-green/20 text-emerald-green rounded-full text-sm font-semibold">
                          <Calendar className="w-4 h-4" />
                          <span>{detailedInfo?.period || ruler.period}</span>
                        </span>
                        <span className="flex items-center space-x-1 px-3 py-1 bg-peacock-blue/20 text-peacock-blue rounded-full text-sm font-semibold">
                          <MapPin className="w-4 h-4" />
                          <span>{ruler.region}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  {detailedInfo ? (
                    <div className="space-y-4">
                      <div className="prose prose-lg max-w-none">
                        <p className="text-text-dark/80 leading-relaxed">
                          {detailedInfo.description}
                        </p>
                      </div>

                      {/* Achievements */}
                      {detailedInfo.achievements &&
                        detailedInfo.achievements.length > 0 && (
                          <div className="mt-6">
                            <h3 className="text-xl font-bold text-text-dark mb-4 flex items-center space-x-2">
                              <span className="text-2xl">🏆</span>
                              <span>Key Achievements</span>
                            </h3>
                            <ul className="space-y-3">
                              {detailedInfo.achievements.map(
                                (achievement, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start space-x-3"
                                  >
                                    <span className="text-temple-gold text-xl flex-shrink-0">
                                      •
                                    </span>
                                    <span className="text-text-dark/80 leading-relaxed">
                                      {achievement.description}
                                    </span>
                                  </li>
                                )
                              )}
                            </ul>
                          </div>
                        )}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-text-dark/60 text-lg">
                        Detailed information about {ruler.name} is not available
                        in our database.
                      </p>
                    </div>
                  )}

                  {index !== rulers.length - 1 && (
                    <div className="border-t-2 border-temple-gold/20 mt-8"></div>
                  )}
                </div>
              );
            })}

            {/* Action Buttons */}
            <div className="flex space-x-4 mt-8 pt-6 border-t-2 border-temple-gold/20">
              <button
                onClick={cancel}
                className="flex items-center space-x-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all shadow-lg"
              >
                <VolumeX className="w-5 h-5" />
                <span>Stop Reading</span>
              </button>
              <button
                onClick={onClose}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-royal-saffron to-temple-gold hover:opacity-90 text-white rounded-lg font-semibold transition-all shadow-lg"
              >
                <span>Close</span>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default RulerModal;
