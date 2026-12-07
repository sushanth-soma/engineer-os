import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

export interface User {
  id: string
  email?: string | null | undefined
  user_metadata?: Record<string, any>
  app_metadata?: Record<string, any>
  created_at?: string
  updated_at?: string
}

interface AuthState {
  user: User | null
  loading: boolean
  setUser: (user: User | null) => void
  setLoading: (loading: boolean) => void
  signOut: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      loading: true,
      setUser: (user) => set({ user, loading: false }),
      setLoading: (loading) => set({ loading }),
      signOut: () => set({ user: null, loading: false }),
    }),
    {
      name: "engineer-os-auth",
      storage: createJSONStorage(() => localStorage),
    }
  )
)
