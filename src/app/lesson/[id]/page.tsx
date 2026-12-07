"use client";

import * as React from "react"
import { useRouter } from "next/navigation"
import { getLessonBrowser } from "@/lib/data-browser"
import { LessonWorkspace } from "@/components/lesson-workspace"

export default function LessonPage({
  params,
}: {
  params: { id: string }
}) {
  const [data, setData] = React.useState<{ lesson: any; chapterLessons: any[]; videos: any[]; resources: any[]; questions: any[] } | null>(null)
  const [loading, setLoading] = React.useState(true)
  const router = useRouter()

  React.useEffect(() => {
    let cancelled = false
    ;(async () => {
      const d = await getLessonBrowser(params.id)
      if (!cancelled) {
        if (!d?.lesson) { router.push("/roadmap"); return }
        setData(d); setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, [params.id, router])

  if (loading) return <div className="h-96 flex items-center justify-center"><p className="text-muted-foreground">Loading lesson…</p></div>
  if (!data?.lesson) return null

  return <LessonWorkspace lesson={data.lesson} chapterLessons={data.chapterLessons} videos={data.videos} resources={data.resources} questions={data.questions} />
}
