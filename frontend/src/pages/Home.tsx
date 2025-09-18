import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Users, Search, MessageCircle, Star, Camera } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-secondary-900 mb-6">
          Connect Filmmakers with
          <span className="text-primary-600 block">Creative Talent</span>
        </h1>
        <p className="text-xl text-secondary-600 max-w-3xl mx-auto mb-8">
          The collaborative platform where amateur filmmakers find their perfect crew, 
          and creative professionals discover exciting projects to build their careers.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/create-project" className="btn-primary text-lg px-8 py-3">Post a Project</Link>
          <Link to="/projects" className="btn-secondary text-lg px-8 py-3">Find Work</Link>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[{
          icon: Users, title: 'Find Your Crew', desc: 'Connect with all 24 film crafts professionals.',
          color: 'primary'
        }, {
          icon: Search, title: 'Smart Matching', desc: 'Advanced search by role, location, equipment.',
          color: 'accent'
        }, {
          icon: MessageCircle, title: 'Collaborate Seamlessly', desc: 'Built-in chat and project management.',
          color: 'success'
        }, {
          icon: Star, title: 'Build Reputation', desc: 'Showcase portfolio and get rated.',
          color: 'warning'
        }, {
          icon: Camera, title: 'Equipment Sharing', desc: 'List and find cameras, lenses, and gear.',
          color: 'error'
        }, {
          icon: Film, title: 'Real Projects', desc: 'Work on actual projects that build your reel.',
          color: 'primary'
        }].map((feature, i) => (
          <div key={i} className="card">
            <div className={`bg-${feature.color}-100 p-3 rounded-lg w-fit mb-4`}>
              <feature.icon className={`h-6 w-6 text-${feature.color}-600`} />
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">{feature.title}</h3>
            <p className="text-secondary-600">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
