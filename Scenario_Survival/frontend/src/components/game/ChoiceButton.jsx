import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ChoiceButton({ text, points, onClick, revealed, index }) {
  return (
    <motion.button
      initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 + index * 0.15 }}
      whileHover={!revealed ? { scale: 1.03 } : {}}
      whileTap={!revealed ? { scale: 0.97 } : {}}
      onClick={onClick}
      disabled={revealed}
      className={`relative w-full p-5 rounded-xl border-2 text-left transition-all duration-300 font-body
        ${revealed 
          ? 'border-primary/40 bg-primary/10 cursor-default' 
          : 'border-border bg-card hover:border-primary/60 hover:bg-secondary cursor-pointer'
        }`}
    >
      {revealed ? (
        <span className="text-2xl font-display font-bold text-primary">+ {points}</span>
      ) : (
        <span className="text-sm md:text-base text-foreground leading-relaxed">{text}</span>
      )}
    </motion.button>
  );
}