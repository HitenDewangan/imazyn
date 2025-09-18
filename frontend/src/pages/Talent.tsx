import React from 'react';
import { Link } from 'react-router-dom';

const Talent: React.FC = () => {
  const talents = [{id:1,name:'Alex Rivera',role:'Video Editor'},{id:2,name:'Sarah Kim',role:'Cinematographer'},{id:3,name:'Marcus Johnson',role:'Sound Engineer'}];
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 mb-8">Find Creative Talent</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {talents.map(talent => (
          <div key={talent.id} className="card hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-xl">
              {talent.name.split(' ').map(n => n[0]).join('')}
            </div>
            <h3 className="font-semibold text-center text-secondary-900">{talent.name}</h3>
            <p className="text-sm text-secondary-600 text-center mb-4">{talent.role}</p>
            <div className="flex justify-center">
              <Link to={`/talent/${talent.id}`} className="btn-primary">View Profile</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Talent;
