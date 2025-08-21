import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface ExperiencesState {
  isExperiencesDone: boolean;
  isProjectsVisited: boolean;
  setIsExperiencesDone: (value: boolean) => void;
  setIsProjectsVisited: (value: boolean) => void;
}

export const useExperiencesStore = create<ExperiencesState>()(
  persist(
    (set) => ({
      isExperiencesDone: false,
      isProjectsVisited: false,
      setIsExperiencesDone: (value) => set({ isExperiencesDone: value }),
      setIsProjectsVisited: (value) => set({ isProjectsVisited: value }),
    }),
    {
      name: 'experiences-storage',
      storage: createJSONStorage(() => {
        if (typeof window !== 'undefined') {
          return window.localStorage;
        }
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {}
        };
      }),
      skipHydration: true,
    }
  )
);