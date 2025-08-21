import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

interface AboutState {
  isAboutDone: boolean
  isTextAnimationDone: boolean
  discardAnimation: boolean
  setIsAboutDone: (value: boolean) => void
  setIsTextAnimationDone: (value: boolean) => void
  setDiscardAnimation: (value: boolean) => void
}

export const useAboutStore = create<AboutState>()(
  persist(
    (set) => ({
      isAboutDone: false,
      isTextAnimationDone: false,
      discardAnimation: false,
      setIsAboutDone: (value) => set({ isAboutDone: value }),
      setIsTextAnimationDone: (value) => set({ isTextAnimationDone: value }),
      setDiscardAnimation: (value) => set({ discardAnimation: value }),
    }),
    {
      name: 'about-storage',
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
)