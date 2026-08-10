import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [userRoles, setUserRoles] = useState(() => {
    try {
      const raw = localStorage.getItem('auth_roles');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('auth_roles', JSON.stringify(userRoles));
  }, [userRoles]);

  const login = ({ role, username }) => {
    setUserRoles((s) => ({ ...s, [role]: { username, loggedIn: true } }));
  };

  const logout = (role) => {
    setUserRoles((s) => {
      const copy = { ...s };
      delete copy[role];
      return copy;
    });
  };

  // clear all logged-in roles (convenience for demo)
  const logoutAll = () => {
    setUserRoles({});
  };

  const signup = ({ role, username, password }) => {
    // simple client-side signup: store credentials per role
    const usersRaw = localStorage.getItem('demo_users') || '{}';
    const users = JSON.parse(usersRaw);
    users[role] = users[role] || {};
    users[role][username] = { password };
    localStorage.setItem('demo_users', JSON.stringify(users));
    // auto-login after signup
    login({ role, username });
  };

  const isAuthenticated = (role) => !!userRoles[role] && userRoles[role].loggedIn;

  const value = { userRoles, login, logout, logoutAll, signup, isAuthenticated };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export default AuthContext;
