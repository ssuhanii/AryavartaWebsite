import React, { useState } from "react";
import FloatingFacts from "../components/FloatingFacts";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Timeline from "../components/Timeline";
import Map from "../components/Map";
import Search from "../components/Search";
import RulerTiles from "../components/RulerTiles";
import RulerModal from "../components/RulerModal";
import HeroSection from "../components/HeroSection";
import StatsCards from "../components/StatsCards";
import { PeriodKey, RulerTile } from "../types";
import { Scroll, Crown, Map as MapIcon } from "lucide-react";

const Home: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodKey | null>(null);
  const [selectedRulers, setSelectedRulers] = useState<RulerTile[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  const [timelineRef, timelineInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [mapRef, mapInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [tilesRef, tilesInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handlePeriodSelect = (period: PeriodKey) => {
    setSelectedPeriod(period);
  };

  const handleRulerSelect = (ruler: RulerTile) => {
    setSelectedRulers([ruler]);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedRulers([]);
  };

  return (
    <div className="min-h-screen relative">
      {/* Floating Facts Component - Global */}
      <FloatingFacts position="right" />

      {/* Hero Section */}
      <HeroSection />

      {/* Floating Divider 1 */}
      <div className="relative py-8">
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-temple-gold/30 rounded-full"
          />
        </div>
      </div>

      {/* Stats Cards */}
      <StatsCards />

      {/* Interactive Section Divider */}
      <motion.div
        className="container mx-auto px-4 py-12 flex justify-center space-x-8"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="w-20 h-20 rounded-full bg-gradient-to-br from-royal-saffron to-temple-gold flex items-center justify-center shadow-xl cursor-pointer"
          title="Explore Timeline"
        >
          <Scroll className="w-8 h-8 text-white" />
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.1, rotate: -5 }}
          className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-green to-peacock-blue flex items-center justify-center shadow-xl cursor-pointer"
          title="Discover Rulers"
        >
          <Crown className="w-8 h-8 text-white" />
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="w-20 h-20 rounded-full bg-gradient-to-br from-peacock-blue to-royal-saffron flex items-center justify-center shadow-xl cursor-pointer"
          title="View Map"
        >
          <MapIcon className="w-8 h-8 text-white" />
        </motion.div>
      </motion.div>

      {/* Search Section */}
      <motion.div
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Search onRulerSelect={handleRulerSelect} />
      </motion.div>

      {/* Animated Separator */}
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="h-1 bg-gradient-to-r from-transparent via-temple-gold to-transparent"
        />
      </div>

      {/* Timeline Section */}
      <motion.div
        ref={timelineRef}
        id="timeline"
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-12"
        initial={{ opacity: 0, y: 50 }}
        animate={timelineInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <Timeline
          selectedPeriod={selectedPeriod}
          onPeriodSelect={handlePeriodSelect}
        />
      </motion.div>

      {/* Floating Ornament Between Sections */}
      <motion.div
        className="flex justify-center py-12"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 15, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity },
          }}
          className="w-24 h-24 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-royal-saffron to-temple-gold rounded-full opacity-20" />
          <div className="absolute inset-2 bg-gradient-to-br from-temple-gold to-royal-saffron rounded-full opacity-40" />
          <div className="absolute inset-4 bg-gradient-to-br from-royal-saffron to-temple-gold rounded-full flex items-center justify-center">
            <span className="text-2xl">🏛️</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Map Section */}
      <motion.div
        ref={mapRef}
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-12"
        initial={{ opacity: 0, y: 50 }}
        animate={mapInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <Map selectedPeriod={selectedPeriod} />
      </motion.div>

      {/* Animated Separator */}
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="h-1 bg-gradient-to-r from-transparent via-royal-saffron to-transparent"
        />
      </div>

      {/* Ruler Tiles Section */}
      <motion.div
        ref={tilesRef}
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-12"
        initial={{ opacity: 0, y: 50 }}
        animate={tilesInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <RulerTiles onRulerSelect={handleRulerSelect} />
      </motion.div>

      {/* Bottom Floating Elements */}
      <div className="relative py-16">
        <div className="absolute inset-0 flex items-center justify-around px-8 pointer-events-none">
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="w-12 h-12 border-3 border-emerald-green/30 rounded-full"
          />
          <motion.div
            animate={{
              y: [0, -30, 0],
              rotate: [360, 180, 0],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="w-16 h-16 border-3 border-peacock-blue/30 rounded-full"
          />
          <motion.div
            animate={{
              y: [0, -25, 0],
              rotate: [0, -180, -360],
            }}
            transition={{ duration: 9, repeat: Infinity }}
            className="w-14 h-14 border-3 border-royal-saffron/30 rounded-full"
          />
        </div>
      </div>

      {/* Ruler Modal */}
      {modalOpen && (
        <RulerModal
          rulers={selectedRulers}
          isOpen={modalOpen}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default Home;
