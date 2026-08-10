import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signup({ onNavigate, formData }) {
  const { role: initialRole } = formData || {};
  const [selectedRole, setSelectedRole] = useState(initialRole || 'patient');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const auth = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) return;
    auth.signup({ role: selectedRole, username, password });
    const returnTo = formData?.returnTo;
    if (returnTo) {
      onNavigate(returnTo);
    } else {
      if (selectedRole === 'admin') onNavigate('school_home');
      else if (selectedRole === 'doctor') onNavigate('doctor_appointments');
      else if (selectedRole === 'hospital') onNavigate('hospital_dashboard');
      else onNavigate('patient_dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-2">Sign up - {selectedRole || 'Section'}</h2>
        <p className="text-sm text-gray-500 mb-4">Create a demo account for the {selectedRole} section.</p>
        <form onSubmit={handleSubmit}>


          <div className="mb-3">
            <label className="text-xs text-gray-600">Username</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border rounded px-2 py-2 mt-1" />
          </div>
          <div className="mb-3">
            <label className="text-xs text-gray-600">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded px-2 py-2 mt-1" />
          </div>
          <div className="flex items-center justify-between">
            <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg text-base">Sign up</button>
            <button type="button" onClick={() => onNavigate('login', { role: selectedRole })} className="text-sm text-blue-600 hover:text-blue-800 font-semibold underline">Already have an account?</button>
          </div>
        </form>
      </div>
    </div>
  );
}
