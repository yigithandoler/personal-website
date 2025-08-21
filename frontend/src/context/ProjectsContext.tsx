import React, { createContext, useContext, useState } from 'react';
import { Project } from '../types';
import { Exp } from '../services/experiencesService';

interface ProjectsContextType {
  projectsState: {
    method: 'GET' | 'POST';
    endpointPath: string;
    data: (Project | Exp)[];
    isLoading: boolean;
    error: string | null;
    isDropdownOpen: boolean;
    showExperiencesMessage: boolean;
    showFeedbackMessage: boolean;
    projectsCalled: boolean;
  };
  setProjectsState: (state: ProjectsContextType['projectsState']) => void;
}

const ProjectsContext = createContext<ProjectsContextType | undefined>(undefined);

export const ProjectsProvider = ({ children }: { children: React.ReactNode }) => {
  const [projectsState, setProjectsState] = useState<ProjectsContextType['projectsState']>({
    method: 'GET',
    endpointPath: '',
    data: [],
    isLoading: false,
    error: null,
    isDropdownOpen: false,
    showExperiencesMessage: false,
    showFeedbackMessage: false,
    projectsCalled: false,
  });

  return (
    <ProjectsContext.Provider value={{ projectsState, setProjectsState }}>
      {children}
    </ProjectsContext.Provider>
  );
};

export const useProjectsContext = () => {
  const context = useContext(ProjectsContext);
  if (context === undefined) {
    throw new Error('useProjectsContext must be used within a ProjectsProvider');
  }
  return context;
};