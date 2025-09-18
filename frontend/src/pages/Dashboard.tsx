import React from 'react';
import { useAuthContext } from '../context/AuthContext';

const Dashboard: React.FC = () => {
  const { user } = useAuthContext();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 mb-8">
        Welcome back, {user?.name}! 👋
      </h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
            <p className="text-secondary-600">Your dashboard is being built! This will show your projects, applications, and recent activity.</p>
          </div>
        </div>
        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold mb-2">Quick Actions</h3>
            <div className="space-y-2">
              {user?.role === 'filmmaker' ? (
                <button className="btn-primary w-full">Post New Project</button>
              ) : (
                <button className="btn-primary w-full">Browse Projects</button>
              )}
              <button className="btn-secondary w-full">Update Profile</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
