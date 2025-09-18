import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'creative' as 'filmmaker' | 'creative'
  });

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-secondary-900">Join Imazyn</h2>
          <p className="mt-2 text-secondary-600">Start your creative collaboration journey</p>
        </div>
        <form className="mt-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-secondary-700">I am a:</label>
            <div className="grid grid-cols-2 gap-4 mt-2">
              {[{ value: 'filmmaker', label: 'Filmmaker' }, { value: 'creative', label: 'Creative Professional' }].map(role => (
                <button
                  key={role.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, role: role.value as any })}
                  className={`p-3 border rounded-lg text-center transition-colors ${
                    formData.role === role.value ? 'border-primary-500 bg-primary-50' : 'border-secondary-300'
                  }`}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>
          {['name', 'email', 'password'].map(field => (
            <div key={field}>
              <label className="block text-sm font-medium text-secondary-700 capitalize">{field}</label>
              <input
                type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
                value={formData[field as keyof typeof formData]}
                onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                className="input-field"
                required
              />
            </div>
          ))}
          <button type="submit" className="btn-primary w-full">Create Account</button>
          <p className="text-center">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 hover:text-primary-500">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
