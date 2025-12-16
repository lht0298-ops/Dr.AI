import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, name: string) => void;
  register: (email: string, name: string, role: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check local storage on load
    const storedUser = localStorage.getItem('geminiFit_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string, name: string) => {
    // In a real app, verify credentials and fetch role from DB
    // For demo: verify against stored user or just create a user session if matches "admin" logic
    
    // Check if there is a stored user session just to recover role if possible, 
    // otherwise default to user.
    const storedStr = localStorage.getItem('geminiFit_user');
    let role: UserRole = 'user';
    let id = Date.now().toString();

    if (storedStr) {
       const stored = JSON.parse(storedStr);
       if (stored.email === email) {
         role = stored.role;
         id = stored.id;
       }
    }

    const newUser: User = { id, email, name, role };
    setUser(newUser);
    localStorage.setItem('geminiFit_user', JSON.stringify(newUser));
  };

  const register = (email: string, name: string, role: UserRole) => {
    const newUser: User = { 
      id: Date.now().toString(),
      email, 
      name, 
      role 
    };
    setUser(newUser);
    localStorage.setItem('geminiFit_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('geminiFit_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};