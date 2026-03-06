import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { request } from '../api/http.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const data = await request('/auth/me', { token });
        setUser(data.user);
      } catch {
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, [token]);

  const signup = async (payload) => {
    const data = await request('/auth/signup', { method: 'POST', body: payload });
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem('token', data.token);
  };

  const login = async (payload) => {
    const data = await request('/auth/login', { method: 'POST', body: payload });
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem('token', data.token);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
  };

  const value = useMemo(
    () => ({ token, user, loading, signup, login, logout }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
