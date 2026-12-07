"use client";

import * as React from "react"
import { getPracticeProblemsBrowser } from "@/lib/data-browser"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code2, Play, Package, Database, Bug, GraduationCap, ShieldCheck, Layout } from "lucide-react"

const CATEGORY_CONFIG: Record<string, { label: string; icon: any }> = {
  dsa: { label: "DSA", icon: Code2 },
  lld: { label: "LLD", icon: Package },
  hld: { label: "System Design", icon: Layout },
  sql: { label: "SQL", icon: Database },
  debugging: { label: "Debugging", icon: Bug },
  code_review: { label: "Code Review", icon: GraduationCap },
  architecture: { label: "Architecture", icon: ShieldCheck },
  reasoning: { label: "Reasoning", icon: Play },
}

export default function PracticePage() {
  const [data, setData] = React.useState<{ problems: any[]; attempts: any[] } | null>(null)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    let cancelled = false
    ;(async () => {
      const d = await getPracticeProblemsBrowser()
      if (!cancelled) { setData(d); setLoading(false) }
    })()
    return () => { cancelled = true }
  }, [])

  if (loading) return <div className="h-96 flex items-center justify-center"><p className="text-muted-foreground">Loading problems…</p></div>
  if (!data) return null

  const { problems, attempts } = data
  const attemptMap = new Map<string, any>((attempts ?? []).map((a: any) => [a.problem_id, a]))

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Practice Arena</h1>
          <p className="text-muted-foreground">Solve problems before revealing solutions. Categories span DSA, LLD, HLD, SQL, and more.</p>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="w-full">
          <TabsTrigger value="all">All</TabsTrigger>
          {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => (
            <TabsTrigger key={key} value={key}>{cfg.label}</TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <ProblemGrid problems={problems} attemptMap={attemptMap} />
        </TabsContent>
        {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => (
          <TabsContent key={key} value={key} className="mt-4">
            <ProblemGrid
              problems={problems.filter((p: any) => p.category === key)}
              attemptMap={attemptMap}
              emptyMessage={`No ${cfg.label} problems yet.`}
            />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

function ProblemGrid({ problems, attemptMap, emptyMessage }: { problems: any[]; attemptMap: Map<string, any>; emptyMessage?: string }) {
  if (problems.length === 0) {
    return <div className="text-muted-foreground text-sm">{emptyMessage ?? "No problems."}</div>
  }
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {problems.map((p) => {
        const attempt = attemptMap.get(p.id)
        const status = attempt?.status ?? "started"
        const cfg = CATEGORY_CONFIG[p.category]
        return (
          <Card key={p.id}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="flex items-center gap-2">
                <cfg.icon className="h-4 w-4 text-muted-foreground" />
                <Badge variant="outline" size="sm" className="ml-auto">
                  {p.difficulty}
                </Badge>
              </div>
              <Badge variant={status === "solved" ? "default" : "secondary"} size="sm">{status}</Badge>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-base">{p.title}</CardTitle>
              <p className="text-xs text-muted-foreground mb-3 truncate">{p.statement.slice(0, 120)}…</p>
              <div className="flex gap-2">
                <button className="flex-1 py-2 rounded-lg border border-input text-sm text-primary hover:bg-accent">View problem</button>
                {status === "solved" ? (
                  <button className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground text-sm text-white hover:bg-primary/90">View solution</button>
                ) : (
                  <button className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground text-sm text-white hover:bg-primary/90">Start solving</button>
                )}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
