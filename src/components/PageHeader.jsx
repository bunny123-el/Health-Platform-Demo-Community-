import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export function PageHeader({ title, subtitle, onBack, onNavigate }) {
  const auth = useAuth();
  const loggedRoles = Object.keys(auth.userRoles || {});
  const activeRole = loggedRoles[0];
  const username = activeRole ? auth.userRoles[activeRole].username : null;

  const goTo = (page, data) => {
    if (onNavigate) return onNavigate(page, data);
    window.location.hash = page === 'home' ? '' : `#${page}`;
  };

  const handleLogout = () => {
    if (auth.logoutAll) auth.logoutAll();
    else loggedRoles.forEach((r) => auth.logout(r));
    goTo('home');
  };

  return (
    <div className="bg-white shadow-sm border-b sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div>
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-gray-900 mb-3 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </button>
          )}
          <div>
            <h1 className="text-gray-900">{title}</h1>
            {subtitle && <p className="text-gray-600 mt-1">{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-4">
          {activeRole ? (
            <>
              <div className="text-sm text-gray-600">Signed in as <strong>{username}</strong> <span className="text-xs text-gray-400">({activeRole})</span></div>
              <button onClick={handleLogout} className="text-sm text-red-600 hover:underline">Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => goTo('login', { role: 'patient' })} className="text-sm text-indigo-600 hover:underline">Login</button>
              <button onClick={() => goTo('signup', { role: 'patient' })} className="text-sm text-green-600 hover:underline">Sign up</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
