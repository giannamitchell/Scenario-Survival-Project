import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Play, Trophy } from 'lucide-react';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="relative overflow-hidden">
        {/* Background effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 py-24 md:py-36 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-5xl md:text-7xl font-black tracking-wider text-foreground mb-4">
              SCENARIO
            </h1>
            <h1 className="font-display text-5xl md:text-7xl font-black tracking-wider text-primary mb-8">
              SURVIVAL
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-xl mx-auto mb-12 leading-relaxed">
              {t('chooseScenario')}. Every decision shapes your fate.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to="/select">
              <Button size="lg" className="font-display text-lg tracking-wide px-10 py-6 gap-3">
                <Play className="h-5 w-5" />
                {t('startGame')}
              </Button>
            </Link>
            <Link to="/leaderboard">
              <Button size="lg" variant="outline" className="font-display text-lg tracking-wide px-10 py-6 gap-3">
                <Trophy className="h-5 w-5" />
                {t('leaderboard')}
              </Button>
            </Link>
          </motion.div>

          {/* Scenario preview icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex justify-center gap-6 mt-20 text-4xl"
          >
            {['🌲', '🧟', '🧊', '🏜️', '🌊', '🌋'].map((emoji, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
                className="opacity-60"
              >
                {emoji}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}