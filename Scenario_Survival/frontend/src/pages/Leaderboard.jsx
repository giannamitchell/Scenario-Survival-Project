import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '@/lib/LanguageContext';
import { useAuth } from '@/lib/AuthContext'; // 1. Added Auth Context
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Trophy, Crown, Trash2 } from 'lucide-react'; // Added Trash2 icon
import { motion } from 'framer-motion';

// Removed unused Firebase imports since Django handles it now!

const scenarioEmoji = {
  forest: '🌲', zombie: '🧟', iceAge: '🧊',
  desert: '🏜️', ocean: '🌊', volcano: '🌋',
};

export default function Leaderboard() {
  const { t } = useLanguage();
  const { user } = useAuth(); // 2. Grab the logged-in user

  // 3. Added 'refetch' so we can force the leaderboard to update after a delete
  const { data: entries, isLoading, refetch } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: async () => {
      const response = await fetch('/api/scores/');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    },
    initialData: [],
  });

  // 4. The Delete Function
  const handleDeleteScore = async (scoreId) => {
    if (!window.confirm("Are you sure you want to delete your high score?")) return;

    try {
      const response = await fetch(`/api/scores/${scoreId}/`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Tell React Query to fetch the updated list from Django!
        refetch();
      } else {
        console.error("Failed to delete the score.");
        alert("Failed to delete score.");
      }
    } catch (error) {
      console.error("Error deleting score:", error);
    }
  };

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
    if (i === 1) return <span className="text-xl font-display font-bold text-gray-400">2</span>;
    if (i === 2) return <span className="text-xl font-display font-bold text-amber-600">3</span>;
    return <span className="text-muted-foreground font-display font-bold">{i + 1}</span>;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex items-center gap-4 mb-10">
          <Link to="/">
            <Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button>
          </Link>
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground tracking-wide flex items-center gap-3">
              <Trophy className="h-8 w-8 text-primary" /> {t('leaderboard')}
            </h1>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
          </div>
        ) : sorted.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground font-body">
            {t('noScores')}
          </div>
        ) : (
          <div className="space-y-3">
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
                {/* Adjusted column spans to maintain the 12-column grid while making room for the button */}
                <div className="col-span-1 flex justify-center">{rankIcon(i)}</div>
                <div className="col-span-4 text-sm text-foreground truncate">{entry.email}</div>
                <div className="col-span-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{scenarioEmoji[entry.scenario] || '🎮'}</span>
                  <span className="capitalize hidden sm:inline">{entry.scenario === 'iceAge' ? 'Ice Age' : entry.scenario}</span>
                </div>
                <div className="col-span-2 text-right font-display font-bold text-primary">{entry.score}</div>
                <div className="col-span-1 text-center">
                  {entry.survived ? (
                    <span className="text-primary text-sm">✓</span>
                  ) : (
                    <span className="text-destructive text-sm">✗</span>
                  )}
                </div>
                
                {/* 5. The Conditional Delete Button */}
                <div className="col-span-2 flex justify-end">
                  {user && user.email === entry.email && (
                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="h-8 w-8 text-destructive hover:bg-destructive/20 hover:text-destructive"
                      onClick={() => handleDeleteScore(entry.id)}
                      title="Delete your score"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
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