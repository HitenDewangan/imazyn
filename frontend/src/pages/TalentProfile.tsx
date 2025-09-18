import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, MapPin, MessageCircle } from 'lucide-react';

const TalentProfile: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/talent" className="inline-flex items-center text-primary-600 hover:text-primary-500 mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" />Back to Talent
      </Link>
      <div className="bg-white rounded-lg shadow-soft p-8">
        <div className="flex items-center space-x-6 mb-8">
          <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">AR</div>
          <div>
            <h1 className="text-3xl font-bold text-secondary-900">Alex Rivera</h1>
            <p className="text-lg text-secondary-600 mb-2">Video Editor</p>
            <div className="flex items-center space-x-4 text-sm text-secondary-600">
              <div className="flex items-center"><Star className="h-4 w-4 mr-1 fill-current text-yellow-400" />4.9</div>
              <div>23 projects</div>
              <div className="flex items-center"><MapPin className="h-4 w-4 mr-1" />Los Angeles</div>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">About</h2>
            <p className="text-secondary-700">Professional video editor with 7+ years of experience.</p>
          </div>
          <div>
            <button className="btn-primary w-full flex items-center justify-center">
              <MessageCircle className="h-4 w-4 mr-2" />Contact
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default TalentProfile;
