import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Scroll,
  Landmark,
  Globe,
  GraduationCap,
  Target,
} from "lucide-react";

const Sources: React.FC = () => {
  const sources = [
    {
      category: "Ancient Texts",
      icon: Scroll,
      items: [
        "Arthashastra by Kautilya",
        "Rajatarangini by Kalhana",
        "Puranas (various)",
        "Mahavamsa and Dipavamsa",
      ],
    },
    {
      category: "Inscriptions",
      icon: Landmark,
      items: [
        "Junagadh Rock Inscription (Rudradaman I)",
        "Allahabad Pillar Inscription (Samudragupta)",
        "Hathigumpha Inscription (Kharavela)",
        "Nashik Prashasti (Gautamiputra Satakarni)",
      ],
    },
    {
      category: "Archaeological Sources",
      icon: Landmark,
      items: [
        "Harappan excavations",
        "Mauryan palace remains at Pataliputra",
        "Rock-cut caves at Ajanta and Ellora",
        "Temple architecture across various dynasties",
      ],
    },
    {
      category: "Foreign Accounts",
      icon: Globe,
      items: [
        "Indica by Megasthenes",
        "Fa-Hien's travel accounts",
        "Hiuen Tsang's Si-Yu-Ki",
        "Al-Biruni's Tahqiq-i-Hind",
      ],
    },
    {
      category: "Modern Scholarly Works",
      icon: GraduationCap,
      items: [
        "Ancient India by R.C. Majumdar",
        "The Wonder That Was India by A.L. Basham",
        "A Comprehensive History of India by various scholars",
        "Cambridge History of India",
      ],
    },
  ];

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
            Historical Sources
          </h1>
          <p className="text-lg text-text-dark/70 max-w-3xl mx-auto">
            Our platform is built upon extensive research from authentic
            historical sources, inscriptions, archaeological evidence, and
            scholarly works.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-morphism rounded-2xl p-8 mb-12 border-2 border-temple-gold/30"
        >
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-royal-saffron to-temple-gold rounded-full flex items-center justify-center flex-shrink-0">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text-dark mb-3">
                Our Mission
              </h2>
              <p className="text-text-dark/80 leading-relaxed">
                Aryavarta is dedicated to presenting an accurate, engaging, and
                accessible exploration of ancient Indian history. We focus
                exclusively on indigenous civilizations, empires, and cultural
                achievements that shaped Bharat's glorious heritage. Our content
                is carefully researched and sourced from primary historical
                texts, archaeological findings, and peer-reviewed scholarly
                works.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Sources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sources.map((source, index) => {
            const Icon = source.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-morphism rounded-xl p-6 border-2 border-temple-gold/20 hover:border-temple-gold transition-all card-hover"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-royal-saffron to-temple-gold rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-text-dark">
                    {source.category}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {source.items.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-temple-gold text-lg flex-shrink-0 mt-1">
                        •
                      </span>
                      <span className="text-text-dark/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-text-dark/60 italic">
            All information presented is based on historical evidence and
            academic research. We continuously update our content to reflect the
            latest discoveries and scholarly consensus.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Sources;
