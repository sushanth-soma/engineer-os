"use client";

import * as React from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/lib/auth/store"

export default function RootPage() {
  const { user, loading } = useAuthStore()
  const router = useRouter()

  React.useEffect(() => {
    if (loading) return
    router.push(user ? "/dashboard" : "/login")
  }, [user, loading, router])

  return null
}
