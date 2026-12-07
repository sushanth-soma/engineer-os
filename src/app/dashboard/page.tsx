"use client";

import * as React from "react"
import { getDashboardStatsBrowser } from "@/lib/data-browser"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LayoutDashboard, Flame, BookOpen, Clock, TrendingUp, Play, ChevronRight } from "lucide-react"
import Link from "next/link"
import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardPage() {
  const [stats, setStats] = React.useState<any | null>(undefined)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    let cancelled = false
    ;(async () => {
      const s = await getDashboardStatsBrowser()
      if (!cancelled) { setStats(s); setLoading(false) }
    })()
    return () => { cancelled = true }
  }, [])

  if (loading || stats === undefined) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <div className="grid gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="h-32"><Skeleton className="h-full w-full rounded-xl" /></Card>
          ))}
        </div>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Card className="p-6">
          <CardHeader>
            <CardTitle>Loading your dashboard…</CardTitle>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back, {stats.user.email?.split("@")[0] ?? "Engineer"}</h1>
          <p className="text-muted-foreground">Here is where you stand. Pick up exactly where you left off.</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" asChild>
            <Link href="/roadmap"><Play className="mr-2 h-4 w-4" /> Open Roadmap</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Current Streak" value={stats.streak} suffix="days" icon={Flame} />
        <StatCard title="Lessons Completed" value={stats.completedLessons} suffix={stats.totalLessons ? ` / ${stats.totalLessons}` : ""} icon={BookOpen} />
        <StatCard title="Completion" value={stats.completionPercentage} suffix="%" icon={Clock} />
        <StatCard title="Total Learning" value={stats.totalHours} suffix="hours" icon={TrendingUp} />
      </div>

      <section className="border rounded-xl border-input bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Continue where you left off</h2>
          <Button size="sm" asChild>
            <Link href="/roadmap">Browse all tracks</Link>
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {stats.tracks.slice(0, 3).map((track: any) => (
            <Card key={track.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => {}}>
              <CardHeader>
                <CardTitle className="text-base">{track.title}</CardTitle>
                <CardDescription className="text-xs">{track.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                  <span>{track.phase}</span>
                  <Badge variant="outline">Continue</Badge>
                </div>
                <Button size="sm" asChild>
                  <Link href={`/track/${track.slug}`}>Open track <ChevronRight className="ml-1 h-3 w-3" /></Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card className="col-span-2 md:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Recent notes</CardTitle>
            <Button size="sm" asChild>
              <Link href="/notes">View all notes</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {stats.recentNotes.length === 0 ? (
              <p className="text-muted-foreground text-sm">No notes yet. Take notes inside any lesson.</p>
            ) : (
              <ul className="space-y-3">
                {stats.recentNotes.map((note: any) => (
                  <li key={note.id} className="flex items-center justify-between p-3 rounded-lg border border-input/50 hover:bg-accent/50 transition-colors">
                    <div>
                      <div className="text-sm font-medium">{note.title}</div>
                      <div className="text-xs text-muted-foreground truncate max-w-xs">{note.content.slice(0, 90)}…</div>
                    </div>
                    <Link
                      href={`/lesson/${note.lesson_id}`}
                      className="text-xs text-primary underline underline-offset-4 hover:text-primary/90"
                    >
                      Open lesson
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

function StatCard({ title, value, suffix, icon: Icon }: { title: string; value: number | string; suffix?: string; icon: any }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm">{title}</CardTitle>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}<span className="text-sm font-normal text-muted-foreground ml-1">{suffix}</span></div>
      </CardContent>
    </Card>
  )
}
