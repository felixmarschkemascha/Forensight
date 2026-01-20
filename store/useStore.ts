import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Idea } from '@/types/idea'
import { seedIdeas } from '@/lib/seedIdeas'

interface IdeaStore {
  ideas: Idea[]
  initialized: boolean
  initialize: () => void
  addIdea: (idea: Idea) => void
  updateIdea: (id: string, updates: Partial<Idea>) => void
  getIdeaById: (id: string) => Idea | undefined
  getIdeasByDepartment: (department: Idea['department']) => Idea[]
}

export const useStore = create<IdeaStore>()(
  persist(
    (set, get) => ({
      ideas: [],
      initialized: false,

      initialize: () => {
        const state = get()
        if (state.initialized) return

        // Wenn keine Ideen vorhanden sind (auch nach persist load), Seed-Daten laden
        const currentIdeas = state.ideas
        if (!currentIdeas || currentIdeas.length === 0) {
          set({ ideas: seedIdeas, initialized: true })
        } else {
          set({ initialized: true })
        }
      },

      addIdea: (idea) => {
        set((state) => ({
          ideas: [...state.ideas, idea],
        }))
      },

      updateIdea: (id, updates) => {
        set((state) => ({
          ideas: state.ideas.map((idea) =>
            idea.id === id ? { ...idea, ...updates } : idea
          ),
        }))
      },

      getIdeaById: (id) => {
        return get().ideas.find((idea) => idea.id === id)
      },

      getIdeasByDepartment: (department) => {
        return get().ideas.filter((idea) => idea.department === department)
      },
    }),
    {
      name: 'forensight-storage',
      partialize: (state) => ({ ideas: state.ideas }),
    }
  )
)
