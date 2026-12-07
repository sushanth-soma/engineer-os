"use client";

import * as React from "react"
import { createBrowserClient } from "@/lib/supabase/client"
import { useAuthStore } from "@/lib/auth/store"
import { toast } from "@/components/ui/toast"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const setUser = useAuthStore((state) => state.setUser)
  const setLoading = useAuthStore((state) => state.setLoading)

  React.useEffect(() => {
    const supabase = createBrowserClient()
    if (!supabase) {
      setLoading(false)
      return
    }

    // Initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // Listen to auth changes (handles cross-device sync & logout elsewhere)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
        setUser(session?.user ?? null)
        toast({ title: "Welcome back", description: "Your progress is synced across devices." })
      } else if (event === "SIGNED_OUT") {
        setUser(null)
        toast({ title: "Signed out", description: "You have been signed out." })
      }
      setLoading(false)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [setUser, setLoading])

  return <>{children}</>
}
