import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    localStorage.removeItem('novacart_token');
    localStorage.removeItem('novacart_user');
    try {
      return JSON.parse(sessionStorage.getItem('novacart_user') || 'null');
    } catch {
      sessionStorage.removeItem('novacart_user');
      sessionStorage.removeItem('novacart_token');
      return null;
    }
  });

  useEffect(() => {
    const handleUnauthorized = () => setUser(null);
    window.addEventListener('novacart:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('novacart:unauthorized', handleUnauthorized);
  }, []);

  const login = ({ user: userData, accessToken }) => {
    sessionStorage.setItem('novacart_token', accessToken);
    sessionStorage.setItem('novacart_user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = async () => {
    try {
      if (sessionStorage.getItem('novacart_token')) {
        await api.post('/auth/logout');
      }
    } finally {
      sessionStorage.removeItem('novacart_token');
      sessionStorage.removeItem('novacart_user');
      setUser(null);
    }
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
