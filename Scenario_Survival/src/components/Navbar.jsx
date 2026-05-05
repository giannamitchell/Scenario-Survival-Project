import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useLanguage } from '@/lib/LanguageContext';
import { Menu, X, Home, Trophy, Globe, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const handleLogout = () => {
    base44.auth.logout('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-card border-border w-72">
              <div className="flex flex-col gap-2 mt-8">
                {user && (
                  <div className="px-3 py-4 mb-4 border-b border-border">
                    <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-3">
                      <span className="text-2xl font-display text-primary">
                        {user.full_name?.[0] || user.email?.[0] || '?'}
                      </span>
                    </div>
                    <p className="font-body font-medium text-foreground">{user.full_name || 'Player'}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                )}
                <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors text-foreground font-body">
                  <Home className="h-4 w-4 text-primary" /> {t('home')}
                </Link>
                <Link to="/leaderboard" onClick={() => setOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors text-foreground font-body">
                  <Trophy className="h-4 w-4 text-accent" /> {t('leaderboard')}
                </Link>
                <div className="px-3 py-2.5 mt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground mb-2 flex items-center gap-2"><Globe className="h-3 w-3" /> {t('language')}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant={lang === 'en' ? 'default' : 'outline'} onClick={() => setLang('en')} className="text-xs">{t('english')}</Button>
                    <Button size="sm" variant={lang === 'es' ? 'default' : 'outline'} onClick={() => setLang('es')} className="text-xs">{t('spanish')}</Button>
                  </div>
                </div>
                {user && (
                  <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors text-destructive font-body mt-2">
                    <LogOut className="h-4 w-4" /> {t('logout')}
                  </button>
                )}
              </div>
            </SheetContent>
          </Sheet>
          <Link to="/" className="font-display font-bold text-lg text-primary tracking-wider">
            SCENARIO SURVIVAL
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => setLang(lang === 'en' ? 'es' : 'en')} className="text-xs font-body gap-1">
            <Globe className="h-3.5 w-3.5" />
            {lang === 'en' ? 'ES' : 'EN'}
          </Button>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground font-body hidden sm:inline">{t('hello')} {user.email}</span>
              <Button variant="outline" size="sm" onClick={handleLogout} className="font-body text-xs">{t('logout')}</Button>
            </div>
          ) : (
            <Button size="sm" onClick={() => base44.auth.redirectToLogin()} className="font-body">LOGIN</Button>
          )}
        </div>
      </div>
    </nav>
  );
}