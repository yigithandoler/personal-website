// src/context/CoderContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';

type CoderContextType = {
  isCoder: boolean;
  setIsCoder: (value: boolean) => void;
};

const CoderContext = createContext<CoderContextType | undefined>(undefined);

export function CoderProvider({ children }: { children: ReactNode }) {
  const [isCoder, setIsCoder] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('isCoder');
      return stored ? JSON.parse(stored) : false;
    }
    return false;
  });

  const updateIsCoder = (value: boolean) => {
    setIsCoder(value);
    localStorage.setItem('isCoder', JSON.stringify(value));
  };

  return (
    <CoderContext.Provider value={{ isCoder, setIsCoder: updateIsCoder }}>
      {children}
    </CoderContext.Provider>
  );
}

export function useCoderContext() {
  const context = useContext(CoderContext);
  if (context === undefined) {
    throw new Error('useCoderContext must be used within a CoderProvider');
  }
  return context;
}