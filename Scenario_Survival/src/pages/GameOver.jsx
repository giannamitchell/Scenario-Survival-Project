import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import scenarios from '@/lib/scenarioData';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Home, RotateCcw, Trophy } from 'lucide-react';

export default function GameOver() {
  const { t } = useLanguage();
  const urlParams = new URLSearchParams(window.location.search);
  const scenarioKey = urlParams.get('scenario') || 'forest';
  const score = parseInt(urlParams.get('score') || '0');
  const survived = urlParams.get('survived') === 'true';
  const scenario = scenarios[scenarioKey];
  const nameKey = scenarioKey === 'iceAge' ? 'iceAge' : scenarioKey;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="fixed inset-0 z-0">
        <img src={scenario?.image} alt="" className="w-full h-full object-cover opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="relative z-10 max-w-lg mx-auto px-4 py-16 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
          <h1 className="font-display text-2xl text-foreground tracking-wide mb-4">{t('scenarioSurvival')}</h1>

          <div className="inline-block px-6 py-2 rounded-full bg-secondary border border-border mb-8">
            <span className="font-display text-sm text-primary tracking-widest uppercase">{t(nameKey)}</span>
          </div>

          <div className="mb-6">
            <img src={scenario?.image} alt={t(nameKey)} className="w-48 h-48 rounded-2xl object-cover mx-auto border-2 border-border" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <p className="font-body text-lg text-muted-foreground mb-2">{t('finalScore')}</p>
            <p className="font-display text-5xl font-black text-foreground mb-4">{score}</p>

            <p className={`font-display text-2xl font-bold mb-8 ${survived ? 'text-primary' : 'text-destructive'}`}>
              {survived ? t('youSurvived') : t('youDied')}
            </p>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to={`/play?scenario=${scenarioKey}`}>
              <Button size="lg" className="font-display gap-2 w-full sm:w-auto">
                <RotateCcw className="h-4 w-4" /> {survived ? t('playAgain') : t('tryAgain')}
              </Button>
            </Link>
            <Link to="/select">
              <Button size="lg" variant="outline" className="font-display gap-2 w-full sm:w-auto">
                {t('chooseScenario')}
              </Button>
            </Link>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <Link to="/">
              <Button variant="ghost" size="sm" className="font-body gap-2 text-muted-foreground">
                <Home className="h-4 w-4" /> {t('home')}
              </Button>
            </Link>
            <Link to="/leaderboard">
              <Button variant="ghost" size="sm" className="font-body gap-2 text-muted-foreground">
                <Trophy className="h-4 w-4" /> {t('leaderboard')}
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}