import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, X, DollarSign, Calendar, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

const CreateProject: React.FC = () => {
  const navigate = useNavigate();
  const [project, setProject] = useState({
    title: '',
    description: '',
    budget: '',
    location: '',
    deadline: '',
    timeline: '',
    requirements: [''],
    roles: [{ title: '', description: '', budget: '' }]
  });

  const addRole = () => setProject({...project, roles: [...project.roles, { title: '', description: '', budget: '' }]});
  const removeRole = (index: number) => setProject({...project, roles: project.roles.filter((_, i) => i !== index)});
  const updateRole = (index: number, field: string, value: string) => {
    const newRoles = [...project.roles];
    newRoles[index] = {...newRoles[index], [field]: value};
    setProject({...project, roles: newRoles});
  };

  const addRequirement = () => setProject({...project, requirements: [...project.requirements, '']});
  const removeRequirement = (index: number) => setProject({...project, requirements: project.requirements.filter((_, i) => i !== index)});
  const updateRequirement = (index: number, value: string) => {
    const newReqs = [...project.requirements];
    newReqs[index] = value;
    setProject({...project, requirements: newReqs});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Project posted successfully!');
    navigate('/dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-soft p-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-8">Post a New Project</h1>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">Project Title *</label>
              <input type="text" value={project.title} onChange={(e) => setProject({...project, title: e.target.value})} className="input-field" placeholder="e.g., Indie Horror Short Film" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">Total Budget *</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-secondary-400" />
                <input type="text" value={project.budget} onChange={(e) => setProject({...project, budget: e.target.value})} className="input-field pl-10" placeholder="5000" required />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">Location *</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-secondary-400" />
                <input type="text" value={project.location} onChange={(e) => setProject({...project, location: e.target.value})} className="input-field pl-10" placeholder="Los Angeles, CA or Remote" required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">Application Deadline *</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-secondary-400" />
                <input type="date" value={project.deadline} onChange={(e) => setProject({...project, deadline: e.target.value})} className="input-field pl-10" required />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">Project Description *</label>
            <textarea value={project.description} onChange={(e) => setProject({...project, description: e.target.value})} rows={4} className="input-field" placeholder="Describe your project vision, style, and what you're looking for in collaborators..." required />
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">Timeline</label>
            <input type="text" value={project.timeline} onChange={(e) => setProject({...project, timeline: e.target.value})} className="input-field" placeholder="e.g., Pre-production: Dec 2024, Shooting: Jan 2025, Post: Feb 2025" />
          </div>

          {/* Roles Needed */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-secondary-900">Roles Needed</h2>
              <button type="button" onClick={addRole} className="btn-secondary flex items-center text-sm">
                <Plus className="h-4 w-4 mr-1" />Add Role
              </button>
            </div>
            <div className="space-y-4">
              {project.roles.map((role, index) => (
                <div key={index} className="border border-secondary-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-medium text-secondary-900">Role {index + 1}</h3>
                    {project.roles.length > 1 && (
                      <button type="button" onClick={() => removeRole(index)} className="text-error-600 hover:text-error-700">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-1">Role Title</label>
                      <select value={role.title} onChange={(e) => updateRole(index, 'title', e.target.value)} className="input-field">
                        <option value="">Select role...</option>
                        <option>Director of Photography</option>
                        <option>Video Editor</option>
                        <option>Sound Engineer</option>
                        <option>Actor/Actress</option>
                        <option>Production Designer</option>
                        <option>Composer</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-1">Budget for Role</label>
                      <input type="text" value={role.budget} onChange={(e) => updateRole(index, 'budget', e.target.value)} className="input-field" placeholder="$1500" />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-secondary-700 mb-1">Role Description</label>
                    <textarea value={role.description} onChange={(e) => updateRole(index, 'description', e.target.value)} rows={2} className="input-field" placeholder="Describe responsibilities, requirements, and expectations..." />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-secondary-900">Project Requirements</h2>
              <button type="button" onClick={addRequirement} className="btn-secondary flex items-center text-sm">
                <Plus className="h-4 w-4 mr-1" />Add Requirement
              </button>
            </div>
            <div className="space-y-2">
              {project.requirements.map((req, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input type="text" value={req} onChange={(e) => updateRequirement(index, e.target.value)} className="input-field flex-1" placeholder="e.g., Portfolio review required" />
                  {project.requirements.length > 1 && (
                    <button type="button" onClick={() => removeRequirement(index)} className="text-error-600 hover:text-error-700 p-2">
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-secondary-200">
            <button type="button" onClick={() => navigate('/dashboard')} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Post Project</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProject;
