'use client';
import React, { useState } from 'react';
import { Sparkles,Brain, Zap, TrendingUp, Menu, X, Github, Linkedin, Globe } from 'lucide-react';
import Header from '@/components/navigation/header';
import Footer from '@/components/navigation/footer';
import Flashcard from '@/components/flashcards/flashcard';
import AuthModal from '@/components/ui/AuthModal';

export default function CramazingLanding() {
  const [cards,setCards]= useState([
    {
      id: 1,
      front: "What makes Cramazing special?",
      back: "AI-made flashcards with smart timing to remember more, study less.",
      color: "from-purple-500 to-purple-600",
      flipped: false
    },
    {
      id: 2,
      front: "How does spaced repetition work?",
      back: "Shows flashcards right before you forget, locking knowledge in for good.",
      color: "from-blue-500 to-blue-600",
      flipped: false
    },
    {
      id: 3,
      front: "Ready to boost your learning?",
      back: "Yes! Study smarter with Cramazing. Get started in seconds.",
      color: "from-indigo-500 to-indigo-600",
      flipped: false
    }
  ])

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const closeModal = () => {
    setAuthModalOpen(false);
  };


  const handleGetStarted = () => {
    setAuthModalOpen(true);
  };

  const toggleCard = (id) => {
    setCards(cards.map(card => 
      card.id === id ? { ...card, flipped: !card.flipped } : card
    ));
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-white to-blue-50">

      {/* Auth Modal */}
      <AuthModal isOpen={authModalOpen} onClose={()=>{setAuthModalOpen(false)}} />

      <Header onLogin={handleGetStarted} />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Make Learning
            <span className="block bg-linear-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Cramazing
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Create custom flashcard decks, study smarter with spaced repetition, and ace your exams with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleGetStarted}
              className="px-8 py-4 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-xl text-lg font-semibold hover:shadow-2xl transform hover:-translate-y-1 transition-all"
            >
              Get Started
            </button>
           
          </div>
        </div>

        {/* Flashcard Demo */}
        <div className="mt-20 flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
            {cards.map((card)=>(
              <Flashcard front={card.front} back={card.back} frontColor={card.color} backColor={null} onClick={() => toggleCard(card.id)} key={card.id} flipped={card.flipped} />
            )

            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
            Why Students Love Cramazing
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-2xl bg-linear-to-br from-purple-50 to-purple-100 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Smart Study System
              </h3>
              <p className="text-gray-600 text-lg">
                Our intelligent algorithm helps you focus on what you need to learn, maximizing retention and minimizing study time.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-2xl bg-linear-to-br from-blue-50 to-blue-100 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Create in Seconds
              </h3>
              <p className="text-gray-600 text-lg">
                Build custom flashcard decks in moments with our intuitive interface. Study anywhere, anytime, on any device.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-2xl bg-linear-to-br from-indigo-50 to-indigo-100 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-indigo-600 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Track Your Progress
              </h3>
              <p className="text-gray-600 text-lg">
                Watch your knowledge grow with detailed analytics and insights. See what you've mastered and what needs work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-linear-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Study Habits?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Join thousands of students already studying smarter with Cramazing.
          </p>
          <button
            onClick={handleGetStarted}
            className="px-10 py-4 bg-white text-purple-600 rounded-xl text-lg font-semibold hover:shadow-2xl transform hover:-translate-y-1 transition-all"
          >
            Start Learning Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}