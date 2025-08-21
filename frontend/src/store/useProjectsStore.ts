// First, create a new store file
import { create } from 'zustand';

interface ProjectsStore {
  isFeedbackVisited: boolean;
  setIsFeedbackVisited: (value: boolean) => void;
}

export const useProjectsStore = create<ProjectsStore>((set) => ({
  isFeedbackVisited: false,
  setIsFeedbackVisited: (value) => set({ isFeedbackVisited: value }),
}));