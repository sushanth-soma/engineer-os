"use client";

import * as React from "react"
import { createBrowserClient } from "@/lib/supabase/client"
import { useAuthStore } from "@/lib/auth/store"
import { useRouter } from "next/navigation"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail, Lock, AlertCircle, ChevronRight } from "lucide-react"
import { toast } from "@/components/ui/toast"

export default function LoginPage() {
  const router = useRouter()
  const setUser = useAuthStore((s) => s.setUser)
  const setLoading = useAuthStore((s) => s.setLoading)
  const [isSignup, setIsSignup] = React.useState(false)
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [loading, setLoadingLocal] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) return
    setLoadingLocal(true)
    setLoading(true)
    const supabase = createBrowserClient()
    if (!supabase) { setLoadingLocal(false); setLoading(false); return }
    try {
      if (isSignup) {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) throw error
        toast({ title: "Account created", description: "Please verify your email and log in." })
        setIsSignup(false)
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      }
      router.push("/dashboard")
    } catch (err: any) {
      toast({ title: "Authentication failed", description: err.message || "Try again." })
    } finally {
      setLoadingLocal(false)
      setLoading(false)
    }
  }

  const handleOAuth = async (provider: "google" | "github") => {
    const supabase = createBrowserClient()
    if (!supabase) return
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    })
    if (error) toast({ title: "OAuth error", description: error.message })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md shadow-2xl border">
        <CardHeader className="text-center space-y-1">
          <CardTitle className="text-2xl">ENGINEER OS</CardTitle>
          <CardDescription>
            {isSignup ? "Create your account" : "Welcome back. Sign in to continue your learning."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                className="w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                className="w-full"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button
              type="submit"
              className="w-full"
              disabled={loading}
            >
              {loading ? "Signing in…" : isSignup ? "Create account" : "Sign in"}
            </Button>
          </form>
        </CardContent>
        <CardFooter>
          <p className="text-center text-sm text-muted-foreground">
            {isSignup
              ? "Already have an account?"
              : "Don't have an account?"}
            {" "}
            <button
              onClick={() => setIsSignup((p) => !p)}
              className="text-primary font-medium underline underline-offset-4 hover:text-primary/90"
            >
              {isSignup ? "Sign in" : "Sign up"}
            </button>
          </p>
        </CardFooter>
      </Card>

      <div className="fixed bottom-4 right-4 flex gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={() => handleOAuth("github")}
          aria-label="Sign in with GitHub"
        >
          <span className="sr-only">GitHub</span>
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-0.626 13.527-.144 13.751.144 13.842c.418.598 1.435.94 2.273 1.055 1.029.152 1.425.756 1.425.756 1.043 1.123 1.658 1.658 2.465 1.268.236.675.547 1.083 1.066 1.61 1.351 2.047 2.05 2.627 2.05 2.627 1.342.193 1.87-.396 1.87-.396-.602-1.084-1.486-1.584-1.958-2.065-4.168-.595-7.123-2.37-7.123-9.495 0-2.102.748-3.816 2.02-5.162-.204-.497-.89-1.964.376-3.884 0 0 .626-1.293 2.034 3.875 1.206-.619 2.34-.931 3.735-.944 1.412.013 2.862.324 4.137 1.005.612.454.934 1.177.934 1.177 1.218 1.794 1.761 2.949 1.761 2.949 1.034 2.634 3.304 1.926 3.304 1.926 1.604-.776 2.767-1.167 3.998-.866 2.298.553 2.748 2.43 2.748 2.43 1.204 1.68 1.834 3.862 1.195 5.888-.196 1.026-.418 1.833-.678 2.328-.894.784-1.37 1.347-1.733 1.746-.042.708-.073 1.455-.073 2.059 0 .321.223.695.828.584 2.86-1.585 4.803-6.084 4.803-11.385 0-6.627-5.373-12-12-12"/></svg>
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={() => handleOAuth("google")}
          aria-label="Sign in with Google"
        >
          <span className="sr-only">Google</span>
          <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09"/><path fill="#DB4437" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-5.95-4.56H2.18v2.84c3.14 2.04 6.72 3.26 10.58 3.26C17.76 23 22 18.86 22 13.51c0-1.17-.11-2.33-.3-3.46z"/><path fill="#F4B400" d="M12 5.38c1.61 0 3.09.58 4.23 1.56l2.68-2.23C15.19 2.72 12.69 2 10 2 6.11 2 3 5.11 3 9c0 2.22 1.21 4.18 2.94 5.44l-2.32 2.58c-1.18-1.07-1.98-2.47-1.98-4.08 0-1.51.64-2.86 1.68-3.79 1.04-.94 2.38-1.57 3.94-1.57z"/><path fill="#0F9D58" d="M5.84 13.54c1.22-.8 2.06-1.96 2.38-3.42l2.67-2.22c-.02.2-.05.4-.05.61 0 1.61 1.34 2.92 2.99 2.92.34 0 .67-.03 1-.09l1.45 2.62c-1.07.72-2.32 1.14-3.64 1.14-.95 0-1.88-.31-2.63-.88z"/></svg>
        </Button>
      </div>
    </div>
  )
}
