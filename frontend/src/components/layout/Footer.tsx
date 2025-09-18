/**
 * Footer Component - Platform Footer
 * Contains copyright information, links, and platform details
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Heart } from 'lucide-react';

/**
 * Footer component that appears on all pages
 * Provides additional navigation links and platform information
 */
const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-900 text-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand and Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Film className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold">Imazyn</h3>
            </div>
            <p className="text-secondary-300 mb-6 max-w-md">
              The collaborative platform connecting amateur filmmakers with creative professionals. 
              Build your crew, showcase your talent, and create amazing films together.
            </p>
            <div className="text-secondary-400 text-sm">
              <p className="mb-2">Built for the creative community</p>
              <p>Production-ready L2 Project 2025</p>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Platform</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/projects" className="text-secondary-300 hover:text-white transition-colors">
                  Browse Projects
                </Link>
              </li>
              <li>
                <Link to="/talent" className="text-secondary-300 hover:text-white transition-colors">
                  Find Talent
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-secondary-300 hover:text-white transition-colors">
                  Get Started
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-secondary-300 hover:text-white transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-secondary-300 hover:text-white transition-colors">
                  About Imazyn
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-secondary-300 hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-secondary-300 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-secondary-300 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-secondary-700 mt-8 pt-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="text-secondary-300">Built with</span>
            <Heart className="h-4 w-4 text-red-500" fill="currentColor" />
            <span className="text-secondary-300">for filmmakers and creative professionals</span>
          </div>
          <p className="text-secondary-400 text-sm">
            © 2025 Imazyn - Collaborative Filmmaking Platform. All rights reserved.
          </p>
          <p className="text-secondary-500 text-xs mt-2">
            React 18 + TypeScript + Tailwind CSS + Node.js + Express + MongoDB + Socket.io
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
