"use client";

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ChevronRight, Layers, Play, Lock, Clock, AlertTriangle, Star } from "lucide-react"

const STATUS_CONFIG: Record<string, { label: string; icon: any }> = {
  locked: { label: "Locked", icon: Lock },
  available: { label: "Available", icon: Play },
  "in progress": { label: "In Progress", icon: Clock },
  completed: { label: "Completed", icon: Play },
  "needs revision": { label: "Needs Revision", icon: AlertTriangle },
  mastered: { label: "Mastered", icon: Star },
}

interface TrackViewProps {
  track: any
  modules: any[]
}

export function TrackView({ track, modules }: TrackViewProps) {
  const allLessons = modules.flatMap((m) =>
    m.chapters.flatMap((c: any) => c.lessons)
  )
  const completed = allLessons.filter((l: any) => l.status === "completed").length
  const pct = allLessons.length ? Math.round((completed / allLessons.length) * 100) : 0

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{track.title}</h1>
          <p className="text-muted-foreground">{track.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge>{track.phase}</Badge>
          <Badge variant="secondary">{allLessons.length} lessons</Badge>
        </div>
      </div>

      <div className="w-full bg-muted/50 rounded-full h-2 mb-2 overflow-hidden">
        <div className="h-full bg-primary" style={{ width: `${pct}%` }}></div>
      </div>
      <p className="text-sm text-muted-foreground">{completed} / {allLessons.length} lessons · {pct}%</p>

      <div className="grid gap-4">
        {modules.map((module) => (
          <Card key={module.id}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">{module.title}</CardTitle>
              <Badge variant="outline" size="sm">{module.chapters.length} chapters</Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {module.chapters.map((chapter: any) => (
                  <div key={chapter.id} className="border-b border-input/50 pb-3 last:border-0">
                    <div className="flex items-center justify-between cursor-pointer group">
                      <div className="flex items-center gap-2">
                        <Layers className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        <span className="text-sm font-medium">{chapter.title}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="grid gap-1 md:grid-cols-4 pt-2">
                      {chapter.lessons.map((lesson: any) => {
                        const cfg = STATUS_CONFIG[lesson.status] ?? STATUS_CONFIG.available
                        return (
                          <Link
                            key={lesson.id}
                            href={`/lesson/${lesson.id}`}
                            className="flex flex-col items-center gap-1 px-2 py-2 rounded-lg border border-input/50 hover:border-primary/50 transition-colors"
                            title={cfg.label}
                          >
                            <cfg.icon className={cn("h-4 w-4", lesson.status === "completed" ? "text-green-500" : "text-muted-foreground")} />
                            <span className="text-xs truncate" style={{ maxWidth: "80px" }}>{lesson.title}</span>
                            <span className="text-[10px] text-muted-foreground">{lesson.estimated_minutes}m</span>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function cn(...classes: (string | undefined | null | boolean)[]) {
  return classes.filter(Boolean).join(" ")
}
