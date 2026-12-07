"use client";

import * as React from "react"
import { getFlashcardsDueBrowser } from "@/lib/data-browser"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RefreshCw, Play, Clock, Target } from "lucide-react"

export default function RevisionPage() {
  const [due, setDue] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    let cancelled = false
    ;(async () => {
      const d = await getFlashcardsDueBrowser()
      if (!cancelled) { setDue(d); setLoading(false) }
    })()
    return () => { cancelled = true }
  }, [])

  if (loading) return <div className="h-96 flex items-center justify-center"><p className="text-muted-foreground">Loading revisions…</p></div>

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Revision Center</h1>
          <p className="text-muted-foreground">Spaced repetition. Review concepts at optimal intervals to lock in mastery.</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => {}}>
            <RefreshCw className="mr-2 h-4 w-4" /> Start review
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard title="Due for review" value={due.length} icon={Clock} />
        <StatCard title="Schedule" value="Day 1 · 3 · 7 · 14 · 30 · 60" icon={Target} />
        <StatCard title="Method" value="Spaced repetition" icon={Play} />
        <StatCard title="Adaptive" value="Performance-based" icon={RefreshCw} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming revisions</CardTitle>
        </CardHeader>
        <CardContent>
          {due.length === 0 ? (
            <p className="text-muted-foreground text-sm">No cards due right now. Come back later or review ahead of schedule.</p>
          ) : (
            <ul className="space-y-3">
              {due.map((card: any) => (
                <li key={card.id} className="p-3 rounded-lg border border-input/50">
                  <div className="text-sm font-medium">{card.flashcards.front}</div>
                  <button className="mt-2 text-sm text-primary underline underline-offset-4 hover:text-primary/90">Show answer</button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Revision schedule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {["Day 1", "Day 3", "Day 7", "Day 14", "Day 30", "Day 60"].map((label) => (
            <div key={label} className="flex items-center justify-between text-sm p-2 rounded-lg border border-input/50">
              <span>{label}</span>
              <span className="text-muted-foreground">Adaptive</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function StatCard({ title, value, icon: Icon }: { title: string; value: string | number; icon: any }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm">{title}</CardTitle>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  )
}
