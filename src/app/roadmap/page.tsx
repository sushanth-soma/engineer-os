"use client";

import * as React from "react"
import { getRoadmapBrowser } from "@/lib/data-browser"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Layers, ChevronRight, Lock, Play, Clock, AlertTriangle, Star } from "lucide-react"
import Link from "next/link"

const STATUS_CONFIG: Record<string, { label: string; color: "default" | "secondary" | "destructive" | "outline"; icon: any }> = {
  locked: { label: "Locked", color: "secondary", icon: Lock },
  available: { label: "Available", color: "default", icon: Play },
  "in progress": { label: "In Progress", color: "default", icon: Clock },
  completed: { label: "Completed", color: "default", icon: Play },
  "needs revision": { label: "Needs Revision", color: "destructive", icon: AlertTriangle },
  mastered: { label: "Mastered", color: "default", icon: Star },
}

export default function RoadmapPage() {
  const [data, setData] = React.useState<{ tracks: any[] } | null>(null)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    let cancelled = false
    ;(async () => {
      const d = await getRoadmapBrowser()
      if (!cancelled) { setData(d); setLoading(false) }
    })()
    return () => { cancelled = true }
  }, [])

  if (loading) {
    return <div className="h-96 flex items-center justify-center"><p className="text-muted-foreground">Loading roadmap…</p></div>
  }

  const tracks = data?.tracks ?? []

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">My Roadmap</h1>
          <p className="text-muted-foreground">Your structured learning sequence. Prerequisites unlock dependent material.</p>
        </div>
      </div>

      <ScrollArea className="h-[calc(100vh-14rem)] rounded-xl border border-input">
        <div className="p-4 space-y-6">
          {tracks.map((track: any) => (
            <TrackCard key={track.id} track={track} />
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

function TrackCard({ track }: { track: any }) {
  const allLessons = track.modules.flatMap((m: any) =>
    m.chapters.flatMap((c: any) => c.lessons)
  )
  const completed = allLessons.filter((l: any) => l.status === "completed").length
  const pct = allLessons.length ? Math.round((completed / allLessons.length) * 100) : 0

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-lg">{track.title}</CardTitle>
        </div>
        <CardDescription className="text-sm">{track.description}</CardDescription>
        <div className="w-full bg-muted/50 rounded-full h-2 mt-3 overflow-hidden">
          <div className="h-full bg-primary" style={{ width: `${pct}%` }}></div>
        </div>
        <p className="text-xs text-muted-foreground mt-1">{completed} / {allLessons.length} lessons · {pct}%</p>
      </CardHeader>
      <CardContent className="p-0">
        {track.modules.map((module: any) => (
          <div key={module.id} className="border-b border-input/50 last:border-0">
            <div className="flex items-center justify-between px-4 py-3 cursor-pointer group">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">{module.title}</span>
                <Badge variant="outline" size="sm">{module.chapters.length} chapters</Badge>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="px-4 pb-3">
              {module.chapters.map((chapter: any) => (
                <ChapterItem key={chapter.id} chapter={chapter} />
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function ChapterItem({ chapter }: { chapter: any }) {
  return (
    <div className="flex items-center justify-between px-2 py-2 rounded-lg hover:bg-accent cursor-pointer transition-colors group">
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground">{chapter.title}</span>
      </div>
      <div className="flex gap-1">
        {chapter.lessons.map((lesson: any) => {
          const cfg = STATUS_CONFIG[lesson.status] ?? STATUS_CONFIG.available
          return (
            <Link
              key={lesson.id}
              href={`/lesson/${lesson.id}`}
              className="p-1.5 rounded-md"
              title={cfg.label}
            >
              <cfg.icon className={"h-3.5 w-3.5 " + (lesson.status === "completed" ? "text-green-500" : "text-muted-foreground")} />
            </Link>
          )
        })}
      </div>
    </div>
  )
}
