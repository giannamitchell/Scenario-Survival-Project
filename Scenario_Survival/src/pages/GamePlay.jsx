import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { base44 } from '@/api/base44Client';
import scenarios from '@/lib/scenarioData';
import Navbar from '@/components/Navbar';
import ChoiceButton from '@/components/game/ChoiceButton';
import { Button } from '@/components/ui/button';
import { Home, ArrowRight } from 'lucide-react';

export default function GamePlay() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const scenarioKey = urlParams.get('scenario') || 'forest';
  const scenario = scenarios[scenarioKey];

  const [currentNodeId, setCurrentNodeId] = useState('start');
  const [score, setScore] = useState(0);
  const [step, setStep] = useState(1);
  const [revealed, setRevealed] = useState(false);
  const [chosenIndex, setChosenIndex] = useState(null);
  const [history, setHistory] = useState([]);

  if (!scenario) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-foreground">Scenario not found</div>;
  }

  const node = scenario.nodes[currentNodeId];
  const isEnd = !node.choices || node.choices.length === 0;
  const survived = node.survived;

  const handleChoice = (choice, index) => {
    if (revealed) return;
    setRevealed(true);
    setChosenIndex(index);
    setScore(prev => prev + choice.points);
    setHistory(prev => [...prev, { nodeId: currentNodeId, choiceIndex: index, points: choice.points }]);
  };

  const handleNext = () => {
    const choice = node.choices[chosenIndex];
    setCurrentNodeId(choice.next);
    setStep(prev => prev + 1);
    setRevealed(false);
    setChosenIndex(null);
  };

  const handleFinish = async () => {
    const user = await base44.auth.me().catch(() => null);
    if (user) {
      await base44.entities.LeaderboardEntry.create({
        email: user.email,
        score: score,
        scenario: scenarioKey,
        survived: !!survived
      });
    }
    navigate(`/gameover?scenario=${scenarioKey}&score=${score}&survived=${survived ? 'true' : 'false'}`);
  };

  const nameKey = scenarioKey === 'iceAge' ? 'iceAge' : scenarioKey;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Scenario background image */}
      <div className="fixed inset-0 z-0">
        <img src={scenario.image} alt="" className="w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-display text-2xl font-bold text-foreground tracking-wide">{t('scenarioSurvival')}</h1>
          <div className="inline-block mt-3 px-6 py-2 rounded-full bg-secondary border border-border">
            <span className="font-display text-sm text-primary tracking-widest uppercase">{t(nameKey)}</span>
          </div>
          <div className="flex justify-center gap-6 mt-4 font-body text-sm">
            <span className="text-muted-foreground">{t('step')} {step}</span>
            <span className="text-primary font-semibold">{t('score')}: {score}</span>
          </div>
        </div>

        {/* Scenario image */}
        <motion.div
          key={currentNodeId}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-xl overflow-hidden mb-6 border border-border"
        >
          <img src={scenario.image} alt={t(nameKey)} className="w-full h-40 md:h-52 object-cover" />
        </motion.div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentNodeId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <p className="font-body text-base md:text-lg text-foreground leading-relaxed text-center mb-8">
              {node.question[lang] || node.question.en}
            </p>

            {!isEnd && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {node.choices.map((choice, i) => (
                  <ChoiceButton
                    key={i}
                    index={i}
                    text={choice.text[lang] || choice.text.en}
                    points={choice.points}
                    revealed={revealed}
                    onClick={() => handleChoice(choice, i)}
                  />
                ))}
              </div>
            )}

            {/* Next / Finish buttons */}
            {revealed && !isEnd && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                <Button onClick={handleNext} size="lg" className="font-display gap-2">
                  Next <ArrowRight className="h-4 w-4" />
                </Button>
              </motion.div>
            )}

            {isEnd && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
                <div className={`text-3xl font-display font-black ${survived ? 'text-primary' : 'text-destructive'}`}>
                  {survived ? t('youSurvived') : t('youDied')}
                </div>
                <p className="text-lg font-body text-muted-foreground">{t('finalScore')}: <span className="text-foreground font-bold">{score}</span></p>
                <Button onClick={handleFinish} size="lg" className="font-display">{survived ? t('playAgain') : t('tryAgain')}</Button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bottom nav */}
        <div className="flex justify-between items-center mt-8 pt-4 border-t border-border">
          <Link to="/">
            <Button variant="ghost" size="sm" className="font-body gap-2 text-muted-foreground">
              <Home className="h-4 w-4" /> {t('home')}
            </Button>
          </Link>
          <span className="font-body text-sm text-muted-foreground">{t('personalBest')}: {score}</span>
        </div>
      </div>
    </div>
  );
}