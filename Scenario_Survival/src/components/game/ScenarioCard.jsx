import React from 'react';
import { motion } from 'framer-motion';
import scenarios from '@/lib/scenarioData';
import { useLanguage } from '@/lib/LanguageContext';

const scenarioMeta = {
  forest: { emoji: "🌲", color: "from-emerald-900/60 to-emerald-700/30" },
  zombie: { emoji: "🧟", color: "from-red-900/60 to-gray-800/30" },
  iceAge: { emoji: "🧊", color: "from-cyan-900/60 to-blue-800/30" },
  desert: { emoji: "🏜️", color: "from-amber-900/60 to-orange-800/30" },
  ocean: { emoji: "🌊", color: "from-blue-900/60 to-teal-800/30" },
  volcano: { emoji: "🌋", color: "from-red-800/60 to-orange-900/30" },
};

export default function ScenarioCard({ scenarioKey, onClick }) {
  const { t } = useLanguage();
  const meta = scenarioMeta[scenarioKey];
  const scenario = scenarios[scenarioKey];
  const nameKey = scenarioKey === 'iceAge' ? 'iceAge' : scenarioKey;

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onClick(scenarioKey)}
      className="relative w-48 h-64 rounded-xl overflow-hidden group cursor-pointer"
    >
      <img
        src={scenario.image}
        alt={t(nameKey)}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className={`absolute inset-0 bg-gradient-to-t ${meta.color}`} />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
      <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
        <span className="text-3xl mb-2 block">{meta.emoji}</span>
        <h3 className="font-display font-bold text-white text-lg tracking-wide">{t(nameKey)}</h3>
      </div>
    </motion.button>
  );
}