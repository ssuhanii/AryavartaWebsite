import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play, BookOpen, Clock, ChevronRight } from "lucide-react";
import StorylinePlayer from "../components/StorylinePlayer";
import { storylineEpisodes, StorylineEpisode } from "../data/storylineData";

const Storyline: React.FC = () => {
  const [selectedEpisode, setSelectedEpisode] =
    useState<StorylineEpisode | null>(null);
  const [completedEpisodes, setCompletedEpisodes] = useState<Set<string>>(
    new Set(JSON.parse(localStorage.getItem("completedEpisodes") || "[]"))
  );

  const handleEpisodeComplete = (episodeId: string) => {
    const updated = new Set(completedEpisodes);
    updated.add(episodeId);
    setCompletedEpisodes(updated);
    localStorage.setItem(
      "completedEpisodes",
      JSON.stringify(Array.from(updated))
    );
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-text-dark mb-4">
            Historical Storylines
          </h1>
          <p className="text-lg text-text-dark/70 max-w-3xl mx-auto">
            Immerse yourself in captivating narratives from India's glorious
            past. Watch, listen, and learn through beautifully crafted episodes.
          </p>
        </motion.div>

        {/* Episode Player */}
        {selectedEpisode && (
          <StorylinePlayer
            episode={selectedEpisode}
            onClose={() => setSelectedEpisode(null)}
            onComplete={() => handleEpisodeComplete(selectedEpisode.id)}
          />
        )}

        {/* Episodes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {storylineEpisodes.map((episode, index) => {
            const isCompleted = completedEpisodes.has(episode.id);

            return (
              <motion.div
                key={episode.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-morphism rounded-xl overflow-hidden card-hover cursor-pointer group border-2 border-temple-gold/20 hover:border-temple-gold"
                onClick={() => setSelectedEpisode(episode)}
              >
                {/* Thumbnail */}
                <div className="relative h-48 bg-gradient-to-br from-royal-saffron to-temple-gold overflow-hidden">
                  {episode.thumbnail ? (
                    <img
                      src={episode.thumbnail}
                      alt={episode.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <BookOpen className="w-16 h-16 text-white/50" />
                    </div>
                  )}

                  {/* Play Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-8 h-8 text-royal-saffron ml-1" />
                    </div>
                  </div>

                  {/* Completed Badge */}
                  {isCompleted && (
                    <div className="absolute top-4 right-4 bg-emerald-green text-white px-3 py-1 rounded-full text-xs font-semibold">
                      ✓ Completed
                    </div>
                  )}

                  {/* Duration Badge */}
                  <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-lg text-xs flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{Math.ceil(episode.duration / 60)} min</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="px-3 py-1 bg-royal-saffron/20 text-royal-saffron rounded-full text-xs font-semibold">
                      {episode.period}
                    </span>
                    <span className="text-text-dark/40 text-xs">
                      Episode {index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-text-dark mb-2 group-hover:text-royal-saffron transition-colors">
                    {episode.title}
                  </h3>

                  <p className="text-text-dark/70 text-sm mb-4 line-clamp-2">
                    {episode.description}
                  </p>

                  {/* Key Points */}
                  {episode.keyPoints && episode.keyPoints.length > 0 && (
                    <div className="space-y-1 mb-4">
                      {episode.keyPoints.slice(0, 2).map((point, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <ChevronRight className="w-4 h-4 text-temple-gold mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-text-dark/60">
                            {point}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* CTA */}
                  <button className="w-full py-2 bg-gradient-to-r from-royal-saffron to-temple-gold text-white rounded-lg font-semibold transform group-hover:scale-105 transition-all duration-300">
                    {isCompleted ? "Watch Again" : "Start Episode"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Storyline;
