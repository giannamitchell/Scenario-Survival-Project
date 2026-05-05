import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import Navbar from '@/components/Navbar';
import ScenarioCard from '@/components/game/ScenarioCard';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const scenarioKeys = ['forest', 'zombie', 'iceAge', 'desert', 'ocean', 'volcano'];

export default function ScenarioSelect() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSelect = (key) => {
    navigate(`/play?scenario=${key}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center gap-4 mb-10">
          <Link to="/">
            <Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button>
          </Link>
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground tracking-wide">{t('scenarioSurvival')}</h1>
            <p className="font-body text-muted-foreground mt-1">{t('chooseScenario')}</p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 justify-items-center"
        >
          {scenarioKeys.map((key, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <ScenarioCard scenarioKey={key} onClick={handleSelect} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}