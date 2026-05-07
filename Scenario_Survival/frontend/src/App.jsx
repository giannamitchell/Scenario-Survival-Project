import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import { LanguageProvider } from '@/lib/LanguageContext';

import Home from '@/pages/Home';
import ScenarioSelect from '@/pages/ScenarioSelect';
import GamePlay from '@/pages/GamePlay';
import GameOver from '@/pages/GameOver';
import Leaderboard from '@/pages/Leaderboard';
import Login from '@/pages/Login'; // <-- 1. Import the new Login page
import SignUp from './pages/SignUp';

const AuthenticatedApp = () => {
  // 2. We only need these variables from your new Firebase AuthContext
  const { isAuthenticated, isLoadingAuth } = useAuth(); 

  // Show a loading spinner while Firebase checks if you are logged in
  if (isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <Routes>
      {/* 3. The Login Route */}
      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to="/" /> : <Login />} 
      />
      <Route path="/signup" element={<SignUp />} />
      {/* 4. Protect the other routes */}
      <Route path="/" element={isAuthenticated ? <Home /> : <Navigate to="/login" />} />
      <Route path="/select" element={isAuthenticated ? <ScenarioSelect /> : <Navigate to="/login" />} />
      <Route path="/play" element={isAuthenticated ? <GamePlay /> : <Navigate to="/login" />} />
      <Route path="/gameover" element={isAuthenticated ? <GameOver /> : <Navigate to="/login" />} />
      <Route path="/leaderboard" element={isAuthenticated ? <Leaderboard /> : <Navigate to="/login" />} />
      
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <LanguageProvider>
          <Router>
            <AuthenticatedApp />
          </Router>
          <Toaster />
        </LanguageProvider>
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App;