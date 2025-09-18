/**
 * Navbar Component - Main Navigation Bar
 * Responsive navigation with authentication state management
 * Includes links to all major platform sections
 */

import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Film, Menu, X, User, LogOut, Settings, Bell, MessageCircle } from 'lucide-react';
import { useAuthContext } from '../../context/AuthContext';

/**
 * Main navigation component that appears on all pages
 * Handles user authentication state and provides navigation links
 */
const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get authentication state from context (will implement this next)
  const { user, isAuthenticated, logout } = useAuthContext();

  /**
   * Handle user logout process
   */
  const handleLogout = async () => {
    await logout();
    navigate('/');
    setIsUserMenuOpen(false);
  };

  /**
   * Check if current route is active for navigation styling
   */
  const isActiveRoute = (path: string): boolean => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white shadow-soft border-b border-secondary-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Film className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-secondary-900">Imazyn</h1>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/projects" 
              className={`font-medium transition-colors ${
                isActiveRoute('/projects') 
                  ? 'text-primary-600' 
                  : 'text-secondary-700 hover:text-primary-600'
              }`}
            >
              Projects
            </Link>
            <Link 
              to="/talent" 
              className={`font-medium transition-colors ${
                isActiveRoute('/talent') 
                  ? 'text-primary-600' 
                  : 'text-secondary-700 hover:text-primary-600'
              }`}
            >
              Find Talent
            </Link>

            {/* Authentication-based Navigation */}
            {isAuthenticated && user ? (
              <div className="flex items-center space-x-4">
                {/* Dashboard Link */}
                <Link 
                  to="/dashboard" 
                  className={`font-medium transition-colors ${
                    isActiveRoute('/dashboard') 
                      ? 'text-primary-600' 
                      : 'text-secondary-700 hover:text-primary-600'
                  }`}
                >
                  Dashboard
                </Link>

                {/* Create Project Button - only for filmmakers */}
                {user.role === 'filmmaker' && (
                  <Link to="/create-project" className="btn-primary">
                    Post Project
                  </Link>
                )}

                {/* Notifications */}
                <button className="relative p-2 text-secondary-600 hover:text-primary-600 transition-colors">
                  <Bell className="h-5 w-5" />
                  {/* Notification badge - show when there are unread notifications */}
                  <span className="absolute top-0 right-0 h-2 w-2 bg-error-500 rounded-full"></span>
                </button>

                {/* Messages */}
                <Link 
                  to="/chat" 
                  className="relative p-2 text-secondary-600 hover:text-primary-600 transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                </Link>

                {/* User Menu Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-secondary-100 transition-colors"
                  >
                    <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {user.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  </button>

                  {/* User Dropdown Menu */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-secondary-200 py-1">
                      <div className="px-4 py-2 border-b border-secondary-200">
                        <p className="text-sm font-medium text-secondary-900">{user.name}</p>
                        <p className="text-xs text-secondary-500">{user.email}</p>
                      </div>
                      
                      <Link
                        to="/profile"
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-50"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <User className="h-4 w-4" />
                        <span>My Profile</span>
                      </Link>
                      
                      <Link
                        to="/applications"
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-50"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Settings className="h-4 w-4" />
                        <span>My Applications</span>
                      </Link>
                      
                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-error-600 hover:bg-error-50"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Not Authenticated - Show Login/Register */
              <div className="flex items-center space-x-4">
                <Link 
                  to="/login" 
                  className="font-medium text-secondary-700 hover:text-primary-600 transition-colors"
                >
                  Sign In
                </Link>
                <Link to="/register" className="btn-primary">
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-secondary-600 hover:text-primary-600 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-secondary-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                to="/projects"
                className="block px-3 py-2 text-secondary-700 hover:text-primary-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Projects
              </Link>
              <Link
                to="/talent"
                className="block px-3 py-2 text-secondary-700 hover:text-primary-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Find Talent
              </Link>

              {isAuthenticated && user ? (
                <>
                  <Link
                    to="/dashboard"
                    className="block px-3 py-2 text-secondary-700 hover:text-primary-600 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/profile"
                    className="block px-3 py-2 text-secondary-700 hover:text-primary-600 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <Link
                    to="/chat"
                    className="block px-3 py-2 text-secondary-700 hover:text-primary-600 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Messages
                  </Link>
                  {user.role === 'filmmaker' && (
                    <Link
                      to="/create-project"
                      className="block px-3 py-2 bg-primary-600 text-white font-medium rounded-lg mx-3 mt-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Post Project
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 text-error-600 font-medium"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="block px-3 py-2 text-secondary-700 hover:text-primary-600 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="block px-3 py-2 bg-primary-600 text-white font-medium rounded-lg mx-3 mt-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
