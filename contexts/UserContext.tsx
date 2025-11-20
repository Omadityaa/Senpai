import React, { createContext, useContext, useState } from 'react';
import { UserProfile } from '../types';

interface UserContextType {
  user: UserProfile | null;
  login: (user: UserProfile) => void;
  logout: () => void;
  updateStats: (stats: any) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const stored = localStorage.getItem('apd_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (newUser: UserProfile) => {
    setUser(newUser);
    localStorage.setItem('apd_user', JSON.stringify(newUser));
    localStorage.setItem('apd_user_id', newUser.id);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('apd_user');
    localStorage.removeItem('apd_user_id');
  };
  
  const updateStats = (stats: any) => {
      if(user) {
          const updated = { ...user, stats: { ...user.stats, ...stats }};
          setUser(updated);
          localStorage.setItem('apd_user', JSON.stringify(updated));
      }
  }

  return (
    <UserContext.Provider value={{ user, login, logout, updateStats }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within a UserProvider');
  return context;
};