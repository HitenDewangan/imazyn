/**
 * Imazyn - Collaborative Filmmaking Platform
 * Main App component with routing and global providers
 */

import React from 'react';
import { Film, Users, Search, MessageCircle, Star, Camera } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* Navigation Header */}
      <nav className="bg-white shadow-soft border-b border-secondary-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Film className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-secondary-900">Imazyn</h1>
            </div>
            
            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-secondary-700 hover:text-primary-600 font-medium transition-colors">
                Projects
              </a>
              <a href="#" className="text-secondary-700 hover:text-primary-600 font-medium transition-colors">
                Talent
              </a>
              <a href="#" className="text-secondary-700 hover:text-primary-600 font-medium transition-colors">
                About
              </a>
              <button className="btn-primary">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-secondary-900 mb-6">
            Connect Filmmakers with
            <span className="text-primary-600 block">
              Creative Talent
            </span>
          </h1>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto mb-8">
            The collaborative platform where amateur filmmakers find their perfect crew, 
            and creative professionals discover exciting projects to build their careers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-3">
              Post a Project
            </button>
            <button className="btn-secondary text-lg px-8 py-3">
              Find Work
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* Feature 1 */}
          <div className="card">
            <div className="bg-primary-100 p-3 rounded-lg w-fit mb-4">
              <Users className="h-6 w-6 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">
              Find Your Crew
            </h3>
            <p className="text-secondary-600">
              Connect with video editors, cinematographers, actors, musicians, and all 24 film crafts professionals.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="card">
            <div className="bg-accent-100 p-3 rounded-lg w-fit mb-4">
              <Search className="h-6 w-6 text-accent-600" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">
              Smart Matching
            </h3>
            <p className="text-secondary-600">
              Advanced search by role, location, equipment, experience level, and budget to find perfect matches.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="card">
            <div className="bg-success-100 p-3 rounded-lg w-fit mb-4">
              <MessageCircle className="h-6 w-6 text-success-600" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">
              Collaborate Seamlessly
            </h3>
            <p className="text-secondary-600">
              Built-in chat, file sharing, and project management tools to keep your production on track.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="card">
            <div className="bg-warning-100 p-3 rounded-lg w-fit mb-4">
              <Star className="h-6 w-6 text-warning-600" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">
              Build Your Reputation
            </h3>
            <p className="text-secondary-600">
              Showcase your portfolio, get rated by collaborators, and build trust in the creative community.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="card">
            <div className="bg-error-100 p-3 rounded-lg w-fit mb-4">
              <Camera className="h-6 w-6 text-error-600" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">
              Equipment Sharing
            </h3>
            <p className="text-secondary-600">
              List your cameras, lenses, and gear. Find crew members with the equipment you need.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="card">
            <div className="bg-primary-100 p-3 rounded-lg w-fit mb-4">
              <Film className="h-6 w-6 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">
              Real Projects
            </h3>
            <p className="text-secondary-600">
              From indie shorts to web series - work on actual projects that build your reel and resume.
            </p>
          </div>
        </div>

        {/* Status Section */}
        <div className="bg-white rounded-2xl shadow-medium p-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-3 h-3 bg-success-500 rounded-full animate-pulse"></div>
            <span className="text-success-700 font-medium">Development Status</span>
          </div>
          <h2 className="text-3xl font-bold text-secondary-900 mb-4">
            Platform Setup Complete! 🎬
          </h2>
          <p className="text-secondary-600 mb-6">
            The MERN stack foundation is ready. Next steps: Build authentication, user profiles, 
            project posting, application system, and real-time chat features.
          </p>
          <div className="bg-secondary-50 rounded-lg p-4 inline-block">
            <p className="text-sm text-secondary-700">
              <span className="font-medium">Tech Stack:</span> React 18 + TypeScript + Tailwind CSS + Node.js + Express + MongoDB + Socket.io
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-secondary-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-secondary-300">
            © 2025 Imazyn - Collaborative Filmmaking Platform. Built with ❤️ for the creative community.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
