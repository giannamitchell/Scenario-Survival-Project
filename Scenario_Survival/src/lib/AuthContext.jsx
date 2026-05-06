import React, { createContext, useState, useContext, useEffect } from 'react';
import { auth, googleProvider } from '@/lib/firebase'; // <-- Import googleProvider
import { onAuthStateChanged, signOut, signInWithPopup } from 'firebase/auth'; // <-- Import signInWithPopup

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthenticated(!!currentUser);
      setIsLoadingAuth(false);
      setAuthChecked(true);
    });
    return () => unsubscribe();
  }, []);

  // ADD THIS NEW FUNCTION:
  const loginWithGoogle = async () => {
    try {
      // This forces the Google login popup to appear
      await signInWithPopup(auth, googleProvider);
      // Once successful, send them to the home screen
      window.location.href = '/'; 
    } catch (error) {
      console.error("Error signing in with Google:", error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      window.location.href = '/';
    } catch (error) {
      console.error("Error logging out", error);
    }
  };

  const checkUserAuth = () => {};
  const checkAppState = () => {};

  return (
    // Make sure loginWithGoogle is passed into the value down here!
    <AuthContext.Provider value={{ 
      user, isAuthenticated, isLoadingAuth, authChecked, logout, loginWithGoogle, checkUserAuth, checkAppState 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);