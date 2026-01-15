'use client';
import { Sparkles, Github, Linkedin, Globe } from 'lucide-react';

export default function Footer() {
  const handleGithub = () => {
    window.open('https://github.com/kunj406962', '_blank');
  };

  const handleLinkedIn = () => {
    window.open('https://www.linkedin.com/in/kunj-k-patel', '_blank');
  };

  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-6 md:mb-0">
              <div className="w-8 h-8 bg-linear-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Cramazing</span>
            </div>
            
            <div className="flex flex-col items-center md:items-end">
              <p className="mb-4 text-gray-500">Made By: Kunj Patel</p>
              <div className="flex space-x-4">
                <button
                  onClick={handleGithub}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </button>
                <button
                  onClick={handleLinkedIn}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
    </footer>    
  );
}