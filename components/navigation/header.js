'use client';
import React, { useState } from 'react';
import { Sparkles, Brain, Zap, TrendingUp, Menu, X, Github, Linkedin, Globe } from 'lucide-react';

export default function Header({onLogin}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-linear-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-linear-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Cramazing
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={onLogin}
                className="px-6 py-2 text-gray-700 hover:text-purple-600 font-medium transition-colors"
              >
                Login
              </button>
              <button
                onClick={onLogin}
                className="px-6 py-2 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all font-medium"
              >
                Sign Up Free
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              <button
                onClick={onLogin}
                className="w-full px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-colors"
              >
                Login
              </button>
              <button
                onClick={onLogin}
                className="w-full px-6 py-2 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium"
              >
                Sign Up Free
              </button>
            </div>
          </div>
        )}
      </nav>
  );
}