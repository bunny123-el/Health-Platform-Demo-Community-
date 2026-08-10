import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login({ onNavigate, formData }) {
  const { role: initialRole } = formData || {};
  const [selectedRole, setSelectedRole] = useState(initialRole || 'patient');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const auth = useAuth();

  // Initialize demo accounts on mount
  useEffect(() => {
    const existingUsers = localStorage.getItem('demo_users');
    if (!existingUsers || existingUsers === '{}') {
      const demoUsers = {
        patient: { 'demo': { password: 'demo123' } },
        admin: { 'demo': { password: 'demo123' } },
        doctor: { 'demo': { password: 'demo123' } },
        hospital: { 'demo': { password: 'demo123' } }
      };
      localStorage.setItem('demo_users', JSON.stringify(demoUsers));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const roleToUse = selectedRole;
    // verify against stored demo users
    const usersRaw = localStorage.getItem('demo_users') || '{}';
    const users = JSON.parse(usersRaw);
    const roleUsers = users[roleToUse] || {};
    const record = roleUsers[username];
    if (record && record.password === password) {
      auth.login({ role: roleToUse, username });
      const returnTo = formData?.returnTo;
      if (returnTo) {
        onNavigate(returnTo);
      } else {
        if (roleToUse === 'admin') onNavigate('school_home');
        else if (roleToUse === 'doctor') onNavigate('doctor_appointments');
        else if (roleToUse === 'hospital') onNavigate('hospital_dashboard');
        else onNavigate('patient_dashboard');
      }
    } else {
      setError('Invalid credentials. Try signing up first.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-2">Login - {selectedRole || 'Section'}</h2>
        <p className="text-sm text-gray-500 mb-4">Enter demo credentials for the {selectedRole} section.</p>
        <form onSubmit={handleSubmit}>


          <div className="mb-3">
            <label className="text-xs text-gray-600">Username</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border rounded px-2 py-2 mt-1" />
          </div>
          <div className="mb-3">
            <label className="text-xs text-gray-600">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded px-2 py-2 mt-1" />
          </div>
          {error && <div className="text-red-600 text-sm mb-2">{error}</div>}
          <div className="flex items-center justify-between">
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg text-base">Login</button>
            <button type="button" onClick={() => onNavigate('signup', { role: selectedRole })} className="text-sm text-blue-600 hover:text-blue-800 font-semibold underline">Sign up</button>
          </div>
        </form>
      </div>
    </div>
  );
}
