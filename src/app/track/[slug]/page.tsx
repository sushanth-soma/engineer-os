"use client";

import * as React from "react"
import { useRouter } from "next/navigation"
import { getRoadmapBrowser } from "@/lib/data-browser"
import { TrackView } from "@/components/track-view"

export default function TrackPage({
  params,
}: {
  params: { slug: string }
}) {
  const [track, setTrack] = React.useState<any | null>(null)
  const [modules, setModules] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(true)
  const router = useRouter()

  React.useEffect(() => {
    let cancelled = false
    ;(async () => {
      const d = await getRoadmapBrowser()
      if (!cancelled) {
        const t = d.tracks.find((tr: any) => tr.slug === params.slug)
        if (!t) { router.push("/roadmap"); return }
        setTrack(t)
        setModules(t.modules)
        setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, [params.slug, router])

  if (loading) return <div className="h-96 flex items-center justify-center"><p className="text-muted-foreground">Loading track…</p></div>
  if (!track) return null

  return <TrackView track={track} modules={modules} />
}
