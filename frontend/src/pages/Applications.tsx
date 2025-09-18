import React from 'react';
import { Link } from 'react-router-dom';

const Applications: React.FC = () => {
  const apps = [{project: "Horror Film", status: "Pending", date: "2024-12-01"}, {project: "Music Video", status: "Accepted", date: "2024-11-28"}];
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 mb-8">My Applications</h1>
      <div className="space-y-4">
        {apps.map((app, i) => (
          <div key={i} className="card flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-secondary-900">{app.project}</h3>
              <p className="text-sm text-secondary-600">Applied: {app.date}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm ${app.status === "Accepted" ? "bg-success-100 text-success-700" : "bg-warning-100 text-warning-700"}`}>
              {app.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Applications;
