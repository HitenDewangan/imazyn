import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, DollarSign, Calendar, Users } from 'lucide-react';

const Projects: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  
  const mockProjects = [
    { id: 1, title: 'Indie Horror Short Film', budget: '$5000', location: 'Los Angeles', deadline: '2025-01-15', rolesNeeded: ['Director of Photography', 'Sound Engineer'], applicants: 12, filmmaker: 'Sarah Johnson' },
    { id: 2, title: 'Music Video Production', budget: '$3000', location: 'New York', deadline: '2024-12-20', rolesNeeded: ['Video Editor', 'Colorist'], applicants: 8, filmmaker: 'Mike Chen' },
    { id: 3, title: 'Documentary Series', budget: '$8000', location: 'Remote', deadline: '2025-02-10', rolesNeeded: ['Research Assistant', 'Video Editor'], applicants: 15, filmmaker: 'Emma Davis' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-secondary-900">Browse Projects</h1>
        <Link to="/create-project" className="btn-primary">Post Project</Link>
      </div>
      
      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-soft p-6 mb-8">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">Search Projects</label>
            <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-field" placeholder="Project title, description..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">Role</label>
            <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)} className="input-field">
              <option value="">All Roles</option>
              <option value="director">Director</option>
              <option value="editor">Video Editor</option>
              <option value="cinematographer">Cinematographer</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="btn-primary"><Search className="h-4 w-4 mr-2" />Search</button>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {mockProjects.map(project => (
          <div key={project.id} className="card hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-secondary-900">{project.title}</h3>
              <span className="text-sm text-secondary-500">{project.applicants} applicants</span>
            </div>
            <p className="text-secondary-600 mb-4">by {project.filmmaker}</p>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex items-center text-sm text-secondary-600">
                <DollarSign className="h-4 w-4 mr-1" />{project.budget}
              </div>
              <div className="flex items-center text-sm text-secondary-600">
                <MapPin className="h-4 w-4 mr-1" />{project.location}
              </div>
              <div className="flex items-center text-sm text-secondary-600">
                <Calendar className="h-4 w-4 mr-1" />{project.deadline}
              </div>
            </div>
            <div className="mb-4">
              <p className="text-sm font-medium text-secondary-700 mb-2">Roles Needed:</p>
              <div className="flex flex-wrap gap-2">
                {project.rolesNeeded.map(role => <span key={role} className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs">{role}</span>)}
              </div>
            </div>
            <div className="flex space-x-3">
              <Link to={`/projects/${project.id}`} className="btn-secondary flex-1 text-center">View Details</Link>
              <button className="btn-primary flex-1">Apply Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
