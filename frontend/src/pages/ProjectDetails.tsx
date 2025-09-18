import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, DollarSign, Calendar, Users, MessageCircle, ArrowLeft } from 'lucide-react';

const ProjectDetails: React.FC = () => {
  const { id } = useParams();
  
  const project = {
    title: 'Indie Horror Short Film',
    description: 'A psychological horror short film about isolation and paranoia. We are looking for passionate crew members to bring this dark vision to life.',
    budget: '$5000',
    location: 'Los Angeles, CA',
    deadline: '2025-01-15',
    filmmaker: 'Sarah Johnson',
    rolesNeeded: [
      { role: 'Director of Photography', description: 'Experienced DP with horror film background', budget: '$1500', applications: 5 },
      { role: 'Sound Engineer', description: 'Professional sound recording and post-production', budget: '$800', applications: 3 },
    ],
    requirements: ['Portfolio review required', 'Must be available weekends', 'Own transportation preferred'],
    timeline: 'Pre-production: Dec 2024, Shooting: Jan 2025, Post: Feb 2025'
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/projects" className="inline-flex items-center text-primary-600 hover:text-primary-500 mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" />Back to Projects
      </Link>
      
      <div className="bg-white rounded-lg shadow-soft overflow-hidden">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-secondary-900 mb-4">{project.title}</h1>
          <div className="flex items-center text-secondary-600 mb-6">
            <span>Posted by {project.filmmaker}</span>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center">
              <DollarSign className="h-5 w-5 text-primary-600 mr-2" />
              <div><p className="text-sm text-secondary-600">Budget</p><p className="font-semibold">{project.budget}</p></div>
            </div>
            <div className="flex items-center">
              <MapPin className="h-5 w-5 text-primary-600 mr-2" />
              <div><p className="text-sm text-secondary-600">Location</p><p className="font-semibold">{project.location}</p></div>
            </div>
            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-primary-600 mr-2" />
              <div><p className="text-sm text-secondary-600">Deadline</p><p className="font-semibold">{project.deadline}</p></div>
            </div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-3">Project Description</h2>
            <p className="text-secondary-700 leading-relaxed">{project.description}</p>
          </div>
          
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Open Positions</h2>
            <div className="space-y-4">
              {project.rolesNeeded.map(role => (
                <div key={role.role} className="border border-secondary-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-secondary-900">{role.role}</h3>
                    <span className="text-primary-600 font-medium">{role.budget}</span>
                  </div>
                  <p className="text-secondary-600 mb-3">{role.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-secondary-500">{role.applications} applications</span>
                    <button className="btn-primary">Apply for this Role</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold mb-3">Requirements</h3>
              <ul className="space-y-2">
                {project.requirements.map(req => <li key={req} className="text-secondary-600 flex items-start"><span className="text-primary-600 mr-2">•</span>{req}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Timeline</h3>
              <p className="text-secondary-600">{project.timeline}</p>
            </div>
          </div>
          
          <div className="flex space-x-4 mt-8 pt-8 border-t">
            <button className="btn-primary flex-1">Apply to Project</button>
            <button className="btn-secondary flex items-center"><MessageCircle className="h-4 w-4 mr-2" />Message Filmmaker</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
