import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useLanguage } from '@/lib/LanguageContext';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Trophy, Medal, Crown } from 'lucide-react';
import { motion } from 'framer-motion';

const scenarioEmoji = {
  forest: '🌲',
  zombie: '🧟',
  iceAge: '🧊',
  desert: '🏜️',
  ocean: '🌊',
  volcano: '🌋',
};

export default function Leaderboard() {
  const { t } = useLanguage();

  const { data: entries, isLoading } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: () => base44.entities.LeaderboardEntry.list('-score', 50),
    initialData: [],
  });

  // Get highest score per email
  const bestScores = {};
  entries.forEach(e => {
    if (!bestScores[e.email] || e.score > bestScores[e.email].score) {
      bestScores[e.email] = e;
    }
  });
  const sorted = Object.values(bestScores).sort((a, b) => b.score - a.score);

  const rankIcon = (i) => {
    if (i === 0) return <Crown className="h-5 w-5 text-yellow-400" />;
    if (i === 1) return <Medal className="h-5 w-5 text-gray-300" />;
    if (i === 2) return <Medal className="h-5 w-5 text-amber-600" />;
    return <span className="text-sm font-display text-muted-foreground w-5 text-center">{i + 1}</span>;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="flex items-center gap-4 mb-10">
          <Link to="/">
            <Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button>
          </Link>
          <div className="flex items-center gap-3">
            <Trophy className="h-7 w-7 text-accent" />
            <h1 className="font-display text-3xl font-bold text-foreground tracking-wide">{t('leaderboard')}</h1>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-20">
            <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" />
            <p className="mt-4 font-body text-muted-foreground">{t('loading')}</p>
          </div>
        ) : sorted.length === 0 ? (
          <div className="text-center py-20">
            <Trophy className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="font-body text-muted-foreground">{t('noScores')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Header */}
            <div className="grid grid-cols-12 gap-2 px-4 py-2 text-xs font-display uppercase tracking-wider text-muted-foreground">
              <div className="col-span-1">{t('rank')}</div>
              <div className="col-span-5">{t('email')}</div>
              <div className="col-span-3">{t('scenario')}</div>
              <div className="col-span-2 text-right">{t('score')}</div>
              <div className="col-span-1 text-center">✓</div>
            </div>

            {sorted.map((entry, i) => (
              <motion.div
                key={entry.id || i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`grid grid-cols-12 gap-2 px-4 py-3 rounded-xl items-center font-body
                  ${i === 0 ? 'bg-primary/10 border border-primary/30' : 'bg-card border border-border'}
                  ${i < 3 ? 'shadow-lg' : ''}`}
              >
                <div className="col-span-1 flex justify-center">{rankIcon(i)}</div>
                <div className="col-span-5 text-sm text-foreground truncate">{entry.email}</div>
                <div className="col-span-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{scenarioEmoji[entry.scenario] || '🎮'}</span>
                  <span className="capitalize">{entry.scenario === 'iceAge' ? 'Ice Age' : entry.scenario}</span>
                </div>
                <div className="col-span-2 text-right font-display font-bold text-primary">{entry.score}</div>
                <div className="col-span-1 text-center">
                  {entry.survived ? (
                    <span className="text-primary text-sm">✓</span>
                  ) : (
                    <span className="text-destructive text-sm">✗</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}