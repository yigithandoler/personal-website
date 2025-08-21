import React, { createContext, useContext, useState } from 'react';

interface TerminalLine {
  text: string;
  type: 'input' | 'output';
  company?: string;
}

interface IdeContextType {
  ideState: {
    ideCommand: string;
    terminalCommand: string;
    terminalLines: TerminalLine[];
    canRunFile: boolean;
    terminalPlaceholder: string;
    idePrompt: { message: string; isError: boolean } | null;
  };
  setIdeState: (state: IdeContextType['ideState']) => void;
}

const IdeContext = createContext<IdeContextType | undefined>(undefined);

export const IdeProvider = ({ children }: { children: React.ReactNode }) => {
  const [ideState, setIdeState] = useState<IdeContextType['ideState']>({
    ideCommand: '',
    terminalCommand: '',
    terminalLines: [],
    canRunFile: false,
    terminalPlaceholder: 'node experiences.js',
    idePrompt: null,
  });

  return (
    <IdeContext.Provider value={{ ideState, setIdeState }}>
      {children}
    </IdeContext.Provider>
  );
};

export const useIdeContext = () => {
  const context = useContext(IdeContext);
  if (context === undefined) {
    throw new Error('useIdeContext must be used within an IdeProvider');
  }
  return context;
};