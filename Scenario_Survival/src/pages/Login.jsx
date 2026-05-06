import React, { useState } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui/button';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function Login() {
  const { loginWithGoogle } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleStandardLogin = async (e) => {
    e.preventDefault();
    
    try {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = '/';
    } catch (error) {
      console.error("Failed to log in:", error);
      alert("Login failed! Please check your email and password."); 
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-background">
      <div className="w-full max-w-md p-8 space-y-6 bg-card rounded-xl shadow-lg border border-border">
        
        <div className="text-center">
          <h1 className="text-3xl font-display font-bold text-foreground">Welcome Back</h1>
          <p className="text-muted-foreground mt-2">Sign in to continue your survival journey</p>
        </div>

        {/* The fully wired up Email/Password form */}
        <form onSubmit={handleStandardLogin} className="space-y-4">
          
          <div>
            <label className="block text-sm font-medium mb-1 text-foreground">Email</label>
            <input 
              type="email" 
              required
              className="w-full p-2 border border-input bg-background rounded-md text-foreground"
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="survivor@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-foreground">Password</label>
            <input 
              type="password" 
              required
              className="w-full p-2 border border-input bg-background rounded-md text-foreground"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="••••••••"
            />
          </div>
          
          <Button type="submit" className="w-full font-bold">
            Sign In with Email
          </Button>
        </form>

        {/* ADD THIS NEW LINK BLOCK */}
        <div className="text-center text-sm text-muted-foreground mt-4">
          Don't have an account?{' '}
          <a href="/signup" className="text-primary hover:underline font-semibold">
            Create one here
          </a>
        </div>
        {/* END NEW LINK BLOCK */}

        {/* The Magic Divider */}
        {/* The Magic Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>

        {/* The Google Sign-In Button */}
        <Button 
          type="button" 
          variant="outline" 
          className="w-full bg-white text-black hover:bg-gray-100 font-semibold border-gray-300"
          onClick={loginWithGoogle}
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Sign in with Google
        </Button>

      </div>
    </div>
  );
}