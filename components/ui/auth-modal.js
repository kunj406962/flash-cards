'use client';
import React from 'react';
import { signIn, signOut } from 'next-auth/react';
import { useSpring, animated } from '@react-spring/web';
import { Sparkles, X, Github } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AuthModal({ isOpen, onClose }) {
  const router = useRouter();

  // Backdrop animation
  const backdropSpring = useSpring({
    opacity: isOpen ? 1 : 0,
    config: { tension: 300, friction: 30 }
  });

  // Modal animation (fade + scale)
  const modalSpring = useSpring({
    opacity: isOpen ? 1 : 0,
    transform: isOpen ? 'scale(1)' : 'scale(0.95)',
    config: { tension: 300, friction: 25 }
  });

  if (!isOpen) return null;

  const onGoogleAuth = () => {
    signIn('google', {callbackUrl: '/home'});
    console.log('Google OAuth initiated');
  };

  const onGithubAuth = () => {
    console.log('GitHub OAuth initiated');
    signIn('github', {callbackUrl: '/home'});
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Animated Backdrop */}
      <animated.div 
        style={backdropSpring}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Animated Modal */}
      <animated.div 
        style={modalSpring}
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8"
      >
        {/* Rest of your modal content stays the same */}
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-linear-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Cramazing</h2>
          <p className="text-gray-600">Sign in to start your learning journey</p>
        </div>

        <div className="space-y-3">
          <button onClick={onGoogleAuth} className="w-full flex items-center justify-center space-x-3 px-6 py-3 bg-white border-2 border-gray-300 rounded-xl hover:border-purple-600 hover:bg-purple-50 transition-all font-semibold text-gray-700">
            <svg className="w-5 h-5" viewBox="0 0 24 24">{/* Google SVG (use chatgpt)*/}
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <button onClick={onGithubAuth} className="w-full flex items-center justify-center space-x-3 px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all font-semibold">
            <Github className="w-5 h-5" />
            <span>Continue with GitHub</span>
          </button>
        </div>

        <p className="text-xs text-gray-500 text-center mt-6">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </animated.div>
    </div>
  );
}