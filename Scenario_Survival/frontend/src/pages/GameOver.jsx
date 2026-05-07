import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import scenarios from '@/lib/scenarioData';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Home, RotateCcw, Trophy } from 'lucide-react';

// 1. Import your Firebase tools
import { db, auth } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function GameOver() {
  const { t } = useLanguage();
  const urlParams = new URLSearchParams(window.location.search);
  const scenarioKey = urlParams.get('scenario') || 'forest';
  const score = parseInt(urlParams.get('score') || '0');
  const navigate = useNavigate();
  const survived = urlParams.get('survived') === 'true';
  const scenario = scenarios[scenarioKey];
  const nameKey = scenarioKey === 'iceAge' ? 'iceAge' : scenarioKey;

  // 2. Track if we've already saved the score to prevent duplicates
  const [isSaved, setIsSaved] = useState(false);

  // 3. Automatically save the score when the page loads
  useEffect(() => {
    const saveScore = async () => {
      // If we haven't saved yet, and we have a user (from your AuthContext)
      if (!isSaved && auth.currentUser) {
        try {
          const response = await fetch('/api/scores/', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              email: auth.currentUser.email,
              score: score,
              scenario: scenarioKey,
              survived: survived
            })
          });

          if (response.ok) {
            setIsSaved(true);
            console.log("Score saved to Django!");
          }
        } catch (error) {
          console.error("Error saving score: ", error);
        }
      }
    };

    saveScore();
  }, [isSaved, score, scenarioKey, survived]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="fixed inset-0 z-0">
        <img src={scenario?.image} alt="" className="w-full h-full object-cover opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="relative z-10 max-w-lg mx-auto px-4 py-16 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center justify-center w-24 h-24 mb-6 rounded-full bg-primary/20 text-primary border-4 border-primary/30 text-4xl">
            {survived ? '🏆' : '💀'}
          </div>
          
          <h1 className="font-display text-4xl font-black text-foreground tracking-wider mb-2">
            {t(nameKey).toUpperCase()}
          </h1>
          
          <p className="text-muted-foreground font-body mb-8">{t('finalScore')}</p>
          <p className="font-display text-5xl font-black text-foreground mb-4">{score}</p>

          <p className={`font-display text-2xl font-bold mb-8 ${survived ? 'text-primary' : 'text-destructive'}`}>
            {survived ? t('youSurvived') : t('youDied')}
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button 
            size="lg" 
            className="font-display gap-2 w-full sm:w-auto"
            onClick={() => window.location.href = `/play?scenario=${scenarioKey}`}
          >
            <RotateCcw className="h-4 w-4" /> {survived ? t('playAgain') : t('tryAgain')}
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="font-display gap-2 w-full sm:w-auto"
            onClick={() => window.location.href = '/select'}
          >
            {t('chooseScenario')}
          </Button>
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
      </div>
    </div>
  );
}