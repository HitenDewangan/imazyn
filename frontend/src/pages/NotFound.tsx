import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-secondary-900 mb-4">404</h1>
        <p className="text-xl text-secondary-600 mb-8">Page not found</p>
        <Link to="/" className="btn-primary inline-flex items-center">
          <Home className="h-4 w-4 mr-2" />Go Home
        </Link>
      </div>
    </div>
  );
};
export default NotFound;
