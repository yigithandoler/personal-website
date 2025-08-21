// src/context/CoderContext.tsx
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type PowerContextType = {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
};

const PowerContext = createContext<PowerContextType | undefined>(undefined);

export function PowerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedState = localStorage.getItem('powerState');
      return savedState ? JSON.parse(savedState) : false;
    }
    return false;
  });

  useEffect(() => {
    localStorage.setItem('powerState', JSON.stringify(isOpen));
  }, [isOpen]);

  return (
    <PowerContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </PowerContext.Provider>
  );
}

export function usePowerContext() {
  const context = useContext(PowerContext);
  if (context === undefined) {
    throw new Error('usePowerContext must be used within a PowerProvider');
  }
  return context;
}