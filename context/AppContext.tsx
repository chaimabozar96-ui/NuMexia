
import React, { createContext, useContext, useState, useEffect } from 'react';
import { GeneratedItem, UserState, ApiKey } from '../types';

interface AppContextType {
  user: UserState;
  addHistoryItem: (item: GeneratedItem) => void;
  useCredits: (amount: number) => boolean;
  addCredits: (amount: number) => void;
  generateApiKey: (name: string) => void;
  revokeApiKey: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserState>(() => {
    const saved = localStorage.getItem('numexia_user');
    return saved ? JSON.parse(saved) : {
      credits: 10,
      history: [],
      isPremium: false,
      apiKeys: []
    };
  });

  useEffect(() => {
    localStorage.setItem('numexia_user', JSON.stringify(user));
  }, [user]);

  const addHistoryItem = (item: GeneratedItem) => {
    setUser(prev => ({
      ...prev,
      history: [item, ...prev.history]
    }));
  };

  const useCredits = (amount: number): boolean => {
    if (user.credits < amount) return false;
    setUser(prev => ({ ...prev, credits: prev.credits - amount }));
    return true;
  };

  const addCredits = (amount: number) => {
    setUser(prev => ({ ...prev, credits: prev.credits + amount }));
  };

  const generateApiKey = (name: string) => {
    const newKey: ApiKey = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      value: `nx_${Math.random().toString(36).substr(2, 32)}`,
      createdAt: Date.now()
    };
    setUser(prev => ({
      ...prev,
      apiKeys: [newKey, ...prev.apiKeys]
    }));
  };

  const revokeApiKey = (id: string) => {
    setUser(prev => ({
      ...prev,
      apiKeys: prev.apiKeys.filter(k => k.id !== id)
    }));
  };

  return (
    <AppContext.Provider value={{ user, addHistoryItem, useCredits, addCredits, generateApiKey, revokeApiKey }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
