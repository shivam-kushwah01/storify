import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../components/lib/api';

// Create the context
const AuthContext = createContext(null);

// Create a custom hook to use the auth context easily
export const useAuth = () => useContext(AuthContext);

// Create the provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This effect runs when the app loads to check if the user is already logged in.
    const checkUserStatus = async () => {
      const accessToken = localStorage.getItem('accessToken');
      if (accessToken) {
        try {
          // If a token exists, fetch the user's data from the backend.
          const response = await api.get('/auth/me');
          setUser(response.data.user);
        } catch (error) {
          console.error('Failed to fetch user on load', error);
          // If fetching fails (e.g., token is invalid), clear stored data.
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          setUser(null);
        }
      }
      setLoading(false);
    };

    checkUserStatus();
  }, []);

  // --- Auth Functions ---

  const login = async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    const { user, accessToken, refreshToken } = response.data;
    
    // Store tokens and user data.
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    setUser(user);
    return user;
  };

  const register = async (name, email, password) => {
     const response = await api.post('/auth/register', { name, email, password });
     // After registration, you might want to automatically log them in
     // or direct them to the login page. Here we'll log them in.
     const { user, accessToken, refreshToken } = response.data;
     localStorage.setItem('accessToken', accessToken);
     localStorage.setItem('refreshToken', refreshToken);
     setUser(user);
     return user;
  };

  const logout = async () => {
    try {
        // Ask the backend to invalidate the refresh token.
        await api.post('/auth/logout');
    } catch (error) {
        console.error("Logout failed on the server, but logging out client-side.", error);
    } finally {
        // Clear user data and tokens from the client.
        setUser(null);
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
    }
  };

  // The value provided to consuming components.
  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
