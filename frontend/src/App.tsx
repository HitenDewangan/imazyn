/**
 * Imazyn - Collaborative Filmmaking Platform
 * Main App component with routing and global providers
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import Profile from './pages/Profile';
import Chat from './pages/Chat';
import CreateProject from './pages/CreateProject';
import Talent from './pages/Talent';
import TalentProfile from './pages/TalentProfile';
import Applications from './pages/Applications';
import NotFound from './pages/NotFound';

// Context Providers
import { AuthProvider } from './context/AuthContext';

/**
 * Main App component with routing configuration
 * Sets up all routes, global context providers, and common UI elements
 */
function App() {
  return (
    <Router>
      {/* Global Context Providers */}
      <AuthProvider>
        <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
          {/* Navigation Bar - appears on all pages */}
          <Navbar />
          
          {/* Main Content Area - different pages based on routes */}
          <main className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetails />} />
              <Route path="/talent" element={<Talent />} />
              <Route path="/talent/:id" element={<TalentProfile />} />
              
              {/* Protected Routes - require authentication */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/create-project" element={<CreateProject />} />
              <Route path="/applications" element={<Applications />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/chat/:conversationId" element={<Chat />} />
              
              {/* 404 Not Found */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          
          {/* Footer - appears on all pages */}
          <Footer />
          
          {/* Global Toast Notifications */}
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                style: {
                  background: '#059669',
                },
              },
              error: {
                style: {
                  background: '#DC2626',
                },
              },
            }}
          />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
