"use client";

import * as React from "react"
import { useAuthStore } from "@/lib/auth/store"
import { createBrowserClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/components/ui/toast"
import { Layout, User, Lock, Palette, Bell } from "lucide-react"

export default function SettingsPage() {
  const user = useAuthStore((s) => s.user)
  const signOut = useAuthStore((s) => s.signOut)
  const [dailyTarget, setDailyTarget] = React.useState(90)
  const [theme, setTheme] = React.useState("dark")
  const [email, setEmail] = React.useState(user?.email ?? "")
  const [name, setName] = React.useState("")
  const supabase = createBrowserClient()

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createBrowserClient()
    if (!supabase) return
    const { error } = await supabase
      .from("user_profiles")
      .upsert({
        id: user?.id,
        email,
        full_name: name,
        daily_target_minutes: dailyTarget,
        theme,
        updated_at: new Date().toISOString(),
      })
    if (error) { toast({ title: "Error", description: error.message }); return }
    toast({ title: "Settings saved" })
  }

  const handleSignOut = async () => {
    const supabase = createBrowserClient()
    if (!supabase) return
    const { error } = await supabase.auth.signOut()
    if (!error) {
      useAuthStore.setState({ user: null })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Layout className="h-5 w-5 text-muted-foreground" />
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dailyTarget">Daily learning target (minutes)</Label>
              <Input id="dailyTarget" type="number" value={dailyTarget} onChange={(e) => setDailyTarget(Number(e.target.value || 90))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="theme">Theme</Label>
              <select id="theme" value={theme} onChange={(e) => setTheme(e.target.value)} className="h-9 rounded-md border border-input bg-background px-3 text-sm">
                <option value="dark">Dark</option>
                <option value="light">Light</option>
              </select>
            </div>
            <Button type="submit">Save profile</Button>
          </form>
          <Separator />
          <button onClick={handleSignOut} className="w-full py-2 rounded-lg border border-destructive text-destructive text-sm hover:bg-destructive/50 transition-colors">
            Sign out
          </button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>About ENGINEER OS</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Personal engineering mastery platform. Built with Next.js, Supabase, and Tailwind CSS. Your data is yours —
            isolated by Row Level Security and synced across devices.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
