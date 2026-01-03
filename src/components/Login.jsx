import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login({ onNavigate, formData }) {
  const { role } = formData || {};
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const auth = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    // verify against stored demo users
    const usersRaw = localStorage.getItem('demo_users') || '{}';
    const users = JSON.parse(usersRaw);
    const roleUsers = users[role] || {};
    const record = roleUsers[username];
    if (record && record.password === password) {
      auth.login({ role, username });
      onNavigate(role === 'student' ? 'school_home' : role === 'doctor' ? 'doctor_appointments' : 'patient_dashboard');
    } else {
      setError('Invalid credentials. Try signing up first.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-2">Login - {role || 'Section'}</h2>
        <p className="text-sm text-gray-500 mb-4">Enter demo credentials for the {role} section.</p>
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
            <button className="bg-indigo-600 text-white px-4 py-2 rounded">Login</button>
            <button type="button" onClick={() => onNavigate('signup', { role })} className="text-sm text-indigo-600">Sign up</button>
          </div>
        </form>
      </div>
    </div>
  );
}
