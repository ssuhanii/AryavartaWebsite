import React from "react";
import { motion } from "framer-motion";
import { Users, Crown, Calendar, Map } from "lucide-react";

const StatsCards: React.FC = () => {
  const stats = [
    {
      icon: Calendar,
      value: "3000+",
      label: "Years of History",
      color: "from-royal-saffron to-temple-gold",
    },
    {
      icon: Crown,
      value: "20+",
      label: "Dynasties",
      color: "from-peacock-blue to-royal-saffron",
    },
    {
      icon: Users,
      value: "20+",
      label: "Great Indian Kings",
      color: "from-emerald-green to-peacock-blue",
    },
    {
      icon: Map,
      value: "30+",
      label: "Regions Covered",
      color: "from-temple-gold to-emerald-green",
    },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="glass-morphism rounded-xl p-6 text-center card-hover group"
          >
            <div
              className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}
            >
              <stat.icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-text-dark mb-2">
              {stat.value}
            </h3>
            <p className="text-text-dark/60 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default StatsCards;
