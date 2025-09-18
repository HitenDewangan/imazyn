import React, { useState } from 'react';
import { useAuthContext } from '../context/AuthContext';
import { Camera, MapPin, Star, Edit, Plus, Upload } from 'lucide-react';

const Profile: React.FC = () => {
  const { user } = useAuthContext();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || '',
    bio: 'Passionate filmmaker with 5 years of experience in independent cinema.',
    location: 'Los Angeles, CA',
    skills: ['Video Editing', 'Color Grading', 'Sound Design'],
    equipment: ['Canon EOS R5', 'DJI Ronin-S', 'Rode VideoMic Pro'],
    portfolio: [{ title: 'Horror Short', url: '#', thumbnail: '/api/placeholder/300/200' }],
    experience: 'Intermediate',
    rating: 4.8,
    completedProjects: 12
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-soft overflow-hidden">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-primary-600 to-secondary-600 p-8 text-white">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold">{profile.name.charAt(0)}</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">{profile.name}</h1>
                <p className="opacity-90 mb-2">{user?.role === 'filmmaker' ? 'Filmmaker' : 'Creative Professional'}</p>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center"><MapPin className="h-4 w-4 mr-1" />{profile.location}</div>
                  <div className="flex items-center"><Star className="h-4 w-4 mr-1 fill-current" />{profile.rating} ({profile.completedProjects} projects)</div>
                </div>
              </div>
            </div>
            <button onClick={() => setIsEditing(!isEditing)} className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg flex items-center">
              <Edit className="h-4 w-4 mr-2" />{isEditing ? 'Save' : 'Edit Profile'}
            </button>
          </div>
        </div>

        <div className="p-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="md:col-span-2 space-y-8">
              {/* Bio */}
              <div>
                <h2 className="text-xl font-semibold mb-4">About</h2>
                {isEditing ? (
                  <textarea value={profile.bio} onChange={(e) => setProfile({...profile, bio: e.target.value})} className="input-field" rows={4} />
                ) : (
                  <p className="text-secondary-700">{profile.bio}</p>
                )}
              </div>

              {/* Portfolio */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold">Portfolio</h2>
                  <button className="btn-secondary flex items-center text-sm"><Plus className="h-4 w-4 mr-1" />Add Work</button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {profile.portfolio.map((item, i) => (
                    <div key={i} className="border border-secondary-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                      <div className="h-32 bg-secondary-100 flex items-center justify-center">
                        <Camera className="h-8 w-8 text-secondary-400" />
                      </div>
                      <div className="p-3">
                        <h3 className="font-medium">{item.title}</h3>
                      </div>
                    </div>
                  ))}
                  <div className="border-2 border-dashed border-secondary-300 rounded-lg h-32 flex items-center justify-center hover:border-primary-400 transition-colors cursor-pointer">
                    <div className="text-center"><Upload className="h-6 w-6 mx-auto mb-2 text-secondary-400" /><span className="text-sm text-secondary-600">Upload Work</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Skills */}
              <div>
                <h3 className="font-semibold mb-3">Skills & Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map(skill => <span key={skill} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">{skill}</span>)}
                  {isEditing && <button className="px-3 py-1 border-2 border-dashed border-secondary-300 rounded-full text-sm text-secondary-500 hover:border-primary-400">+ Add Skill</button>}
                </div>
              </div>

              {/* Equipment */}
              <div>
                <h3 className="font-semibold mb-3">Equipment</h3>
                <div className="space-y-2">
                  {profile.equipment.map(item => <div key={item} className="flex items-center text-sm text-secondary-600"><Camera className="h-4 w-4 mr-2 text-secondary-400" />{item}</div>)}
                  {isEditing && <button className="text-sm text-primary-600 hover:text-primary-500">+ Add Equipment</button>}
                </div>
              </div>

              {/* Experience Level */}
              <div>
                <h3 className="font-semibold mb-3">Experience Level</h3>
                {isEditing ? (
                  <select value={profile.experience} onChange={(e) => setProfile({...profile, experience: e.target.value})} className="input-field">
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                    <option>Professional</option>
                  </select>
                ) : (
                  <span className="px-3 py-1 bg-success-100 text-success-700 rounded-full text-sm">{profile.experience}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
