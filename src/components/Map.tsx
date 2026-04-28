import React, { useState, useCallback } from "react";
import IndiaMapSVG from "./IndiaMapSVG";
import LoadingSpinner from "./LoadingSpinner";
import TooltipComponent from "./TooltipComponent";
// ✅ FIXED: Import the COMPLETE historical data
import { historicalData } from "../data/historicalData";

// Define types locally if they're causing import issues
type PeriodKey =
  | "Ancient"
  | "Classical"
  | "Medieval"
  | "Sultanate"
  | "EarlyModern"
  | "LateModern";

// ✅ FIXED: Correct Achievement type to match your data structure
interface Achievement {
  description: string;
}

interface Ruler {
  ruler: string;
  dynasty: string;
  period: string;
  description: string;
  achievements?: Achievement[]; // Array of objects with description property
  image?: string;
  source?: string;
}

interface HistoricalPeriod {
  years: string;
  description: string;
  rulers: Record<string, Ruler>;
}

interface TooltipProps {
  content: string;
  x: number;
  y: number;
  visible: boolean;
}

interface MapProps {
  selectedPeriod: PeriodKey | null;
}

const formatPeriodName = (period: PeriodKey): string => {
  const names: Record<PeriodKey, string> = {
    Ancient: "Ancient",
    Classical: "Classical",
    Medieval: "Medieval",
    Sultanate: "Sultanate",
    EarlyModern: "Early Modern",
    LateModern: "Late Modern",
  };
  return names[period] || period;
};

// Mock speech hook since we don't have the actual implementation
const useSpeech = () => ({
  speak: (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      speechSynthesis.speak(utterance);
    }
  },
  stopSpeaking: () => {
    if ("speechSynthesis" in window) {
      speechSynthesis.cancel();
    }
  },
});

const Map: React.FC<MapProps> = ({ selectedPeriod }) => {
  const [loading, setLoading] = useState(false);
  const [selectedRuler, setSelectedRuler] = useState<Ruler | null>(null);
  const [tooltip, setTooltip] = useState<TooltipProps>({
    content: "",
    x: 0,
    y: 0,
    visible: false,
  });

  const { speak, stopSpeaking } = useSpeech();

  const handleStateHover = useCallback(
    (event: React.MouseEvent<SVGElement>, stateName: string) => {
      if (!selectedPeriod) return;

      const period = historicalData[selectedPeriod];
      const rulers = period?.rulers;
      const stateRulers = rulers?.[stateName];

      const rect = event.currentTarget.getBoundingClientRect();

      if (!stateRulers || stateRulers.length === 0) {
        setTooltip({
          content: `${stateName}: No data available for this period`,
          x: rect.left + rect.width / 2,
          y: rect.top - 10,
          visible: true,
        });
        return;
      }

      // Compose tooltip content for multiple rulers
      const tooltipContent = stateRulers
        .map(({ ruler, dynasty, period }) => `${ruler} (${dynasty}), ${period}`)
        .join("\n\n");

      setTooltip({
        content: tooltipContent,
        x: rect.left + rect.width / 2,
        y: rect.top - 10,
        visible: true,
      });
    },
    [selectedPeriod]
  );

  const handleStateLeave = useCallback(() => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  }, []);

  const handleStateClick = useCallback(
    (stateName: string) => {
      if (!selectedPeriod) return;

      const period = historicalData[selectedPeriod];
      const rulers = period?.rulers;
      const stateRulers = rulers?.[stateName];

      if (!stateRulers || stateRulers.length === 0) return;

      const firstRuler = stateRulers[0];

      setSelectedRuler(firstRuler);
      stop();

      const textToSpeak = `${firstRuler.ruler} of the ${
        firstRuler.dynasty
      } dynasty, ruled from ${
        firstRuler.period
      }. ${firstRuler.description.substring(0, 200)}`;

      speak(textToSpeak);
    },
    [selectedPeriod, speak, stop]
  );

  if (!selectedPeriod) {
    return (
      <section className="max-w-7xl mx-auto my-12 px-4">
        <div className="bg-white/10 backdrop-blur-sm border border-black/80 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-yellow-400 mb-4">
            Select a Historical Period
          </h3>
          <p className="text-black/80">
            Choose a period from the timeline above to explore the rulers and
            kingdoms of that era.
          </p>
        </div>
      </section>
    );
  }

  const period = historicalData[selectedPeriod];
  const rulers = period?.rulers;
  // ✅ FIXED: Now gets ALL available states from the complete data
  const availableStates = Object.keys(rulers || {});

  console.log("🎯 Map.tsx - Selected Period:", selectedPeriod);
  console.log("🎯 Map.tsx - Available States:", availableStates);
  console.log("🎯 Map.tsx - Period Data:", period);

  return (
    <section className="max-w-7xl mx-auto my-12 px-4">
      <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
        {/* Period Header */}
        <div className="text-center mb-6 p-4 bg-gradient-to-r from-amber-900/30 to-yellow-600/20 rounded-xl border border-yellow-400/30">
          <h3 className="text-2xl font-bold text-black-400 mb-2">
            {formatPeriodName(selectedPeriod)} Period
          </h3>
          <p className="text-lg text-black/90 mb-1">{period.years}</p>
          <p className="text-black/80">{period.description}</p>
        </div>

        <LoadingSpinner visible={loading} />

        <div className="flex flex-col lg:flex-row gap-6">
          {/* India Map */}
          <div className="flex-1">
            <div className="relative">
              <IndiaMapSVG
                onStateHover={handleStateHover}
                onStateLeave={handleStateLeave}
                onStateClick={handleStateClick}
                availableStates={availableStates}
              />
              <TooltipComponent {...tooltip} />
            </div>
          </div>

          {/* Ruler Information Panel */}
          <div className="lg:w-1/3">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 min-h-[300px] relative overflow-hidden">
              <div className="absolute top-4 right-4 text-4xl opacity-10">
                👑
              </div>

              {selectedRuler ? (
                <div className="relative z-10">
                  <h4 className="text-xl font-bold text-black400 mb-3">
                    {selectedRuler.ruler}
                  </h4>

                  <div className="space-y-2 mb-4">
                    <p className="text-black/90">
                      <span className="font-semibold">Dynasty:</span>{" "}
                      {selectedRuler.dynasty}
                    </p>
                    <p className="text-black/90">
                      <span className="font-semibold">Period:</span>{" "}
                      {selectedRuler.period}
                    </p>
                  </div>

                  <p className="text-black/80 text-sm leading-relaxed mb-4">
                    {selectedRuler.description}
                  </p>

                  {selectedRuler.achievements &&
                    selectedRuler.achievements.length > 0 && (
                      <div>
                        <h5 className="font-semibold text-yellow-400 mb-2">
                          Key Achievements
                        </h5>
                        <ul className="space-y-2">
                          {selectedRuler.achievements
                            .slice(0, 3)
                            .map((achievement, index) => {
                              // ✅ FIXED: Proper type handling for achievements
                              const achievementText =
                                achievement.description || "";
                              const truncatedText =
                                achievementText.length > 150
                                  ? achievementText.substring(0, 150) + "..."
                                  : achievementText;

                              return (
                                <li
                                  key={index}
                                  className="text-black/80 text-sm flex items-start"
                                >
                                  <span className="text-black-400 mr-2 flex-shrink-0">
                                    •
                                  </span>
                                  <span>{truncatedText}</span>
                                </li>
                              );
                            })}
                        </ul>
                      </div>
                    )}

                  <button
                    onClick={stopSpeaking}
                    className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 transition-colors"
                    title="Stop Speech"
                  >
                    Stop Reading
                  </button>
                </div>
              ) : (
                <div className="relative z-10 text-center">
                  <h4 className="text-lg font-semibold text-yellow-400 mb-3">
                    Explore the Map
                  </h4>
                  <p className="text-white/80 text-sm">
                    Hover over or click any highlighted region above to learn
                    about the rulers and dynasties from the{" "}
                    {formatPeriodName(selectedPeriod)} period.
                  </p>
                  <div className="mt-4 text-center">
                    <p className="text-yellow-400 text-sm font-semibold">
                      Available States ({availableStates.length}):
                    </p>
                    <p className="text-white/60 text-xs mt-1">
                      {availableStates.join(", ")}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Map;
