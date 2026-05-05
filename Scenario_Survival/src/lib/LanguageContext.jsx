import React, { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    scenarioSurvival: "Scenario Survival",
    startGame: "Start Game",
    leaderboard: "Leaderboard",
    chooseScenario: "Choose Your Scenario",
    back: "Back",
    home: "Home",
    logout: "Logout",
    hello: "Hello!",
    personalBest: "Personal Best",
    finalScore: "Final Score",
    youSurvived: "You Survived!!!",
    youFailed: "You Failed",
    youDied: "You Died!",
    playAgain: "Play Again",
    tryAgain: "Try Again",
    score: "Score",
    email: "Email",
    scenario: "Scenario",
    rank: "Rank",
    survived: "Survived",
    language: "Language",
    english: "English",
    spanish: "Español",
    selectLanguage: "Select Language",
    loading: "Loading...",
    noScores: "No scores yet. Be the first to play!",
    step: "Step",
    of: "of",
    forest: "Forest",
    zombie: "Zombie",
    iceAge: "Ice Age",
    desert: "Desert",
    ocean: "Ocean",
    volcano: "Volcano",
  },
  es: {
    scenarioSurvival: "Supervivencia de Escenarios",
    startGame: "Iniciar Juego",
    leaderboard: "Clasificación",
    chooseScenario: "Elige Tu Escenario",
    back: "Atrás",
    home: "Inicio",
    logout: "Cerrar Sesión",
    hello: "¡Hola!",
    personalBest: "Mejor Puntuación",
    finalScore: "Puntuación Final",
    youSurvived: "¡¡¡Sobreviviste!!!",
    youFailed: "Fallaste",
    youDied: "¡Moriste!",
    playAgain: "Jugar de Nuevo",
    tryAgain: "Intentar de Nuevo",
    score: "Puntuación",
    email: "Correo",
    scenario: "Escenario",
    rank: "Rango",
    survived: "Sobrevivió",
    language: "Idioma",
    english: "English",
    spanish: "Español",
    selectLanguage: "Seleccionar Idioma",
    loading: "Cargando...",
    noScores: "Sin puntuaciones aún. ¡Sé el primero en jugar!",
    step: "Paso",
    of: "de",
    forest: "Bosque",
    zombie: "Zombi",
    iceAge: "Era de Hielo",
    desert: "Desierto",
    ocean: "Océano",
    volcano: "Volcán",
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
  const t = (key) => translations[lang]?.[key] || translations.en[key] || key;
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}