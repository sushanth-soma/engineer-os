"use client";

import * as React from "react"
import { useAuthStore } from "@/lib/auth/store"
import { createBrowserClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  Play,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Check,
  Clock,
  List,
  Video,
  FileText,
  Save,
  Target,
} from "lucide-react"
import { toast } from "@/components/ui/toast"

function Textarea({ className, value, onChange, placeholder, ...props }: any) {
  return (
    <textarea
      className={"flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 " + (className ?? "")}
      value={value ?? ""}
      onChange={onChange}
      placeholder={placeholder}
      {...props}
    />
  )
}

interface LessonWorkspaceProps {
  lesson: any
  chapterLessons: any[]
  videos: any[]
  resources: any[]
  questions: any[]
}

export function LessonWorkspace({
  lesson,
  chapterLessons,
  videos,
  resources,
  questions,
}: LessonWorkspaceProps) {
  const router = useRouter()
  const [progress, setProgress] = React.useState<{ status: string; completed_at: string | null } | null>(null)
  const [notes, setNotes] = React.useState("")
  const [saving, setSaving] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState<"content" | "notes" | "exercise">("content")

  const supabase = createBrowserClient()
  const userId = useAuthStore((s) => s.user?.id)

  // Load progress + notes for this lesson
  React.useEffect(() => {
    if (!userId) return
    let cancelled = false
    ;(async () => {
      if (!supabase) return
      const [pRes, nRes] = await Promise.all([
        supabase
          .from("lesson_progress")
          .select("status, completed_at")
          .eq("user_id", userId)
          .eq("lesson_id", lesson.id)
          .maybeSingle(),
        supabase
          .from("notes")
          .select("content")
          .eq("user_id", userId)
          .eq("lesson_id", lesson.id)
          .order("updated_at", { ascending: false })
          .limit(1),
      ])
      if (cancelled) return
      setProgress((pRes.data as any) ?? { status: "started", completed_at: null })
      setNotes((nRes.data?.[0] as any)?.content ?? "")
    })()
    return () => { cancelled = true }
  }, [userId, lesson.id, supabase])

  const markComplete = async () => {
    if (!userId) return
    const supabase = createBrowserClient()
    if (!supabase) return
    const { error } = await supabase.from("lesson_progress").upsert(
      {
        user_id: userId,
        lesson_id: lesson.id,
        status: "completed",
        completed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id, lesson_id" }
    )
    if (error) { toast({ title: "Error", description: error.message }); return }
    setProgress({ status: "completed", completed_at: new Date().toISOString() })
    toast({ title: "Lesson complete", description: "Progress saved." })
  }

  const saveNotes = async () => {
    if (!userId) return
    const supabase = createBrowserClient()
    if (!supabase) return
    setSaving(true)
    const { error } = await supabase.from("notes").upsert(
      {
        user_id: userId,
        lesson_id: lesson.id,
        title: lesson.title,
        content: notes,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id, lesson_id" }
    )
    setSaving(false)
    if (error) { toast({ title: "Error", description: error.message }); return }
    toast({ title: "Notes saved" })
  }

  const currentIndex = chapterLessons.findIndex((l) => l.id === lesson.id)
  const prevLesson = currentIndex > 0 ? chapterLessons[currentIndex - 1] : null
  const nextLesson = currentIndex < chapterLessons.length - 1 ? chapterLessons[currentIndex + 1] : null

  const trackTitle = lesson.chapters?.modules?.learning_tracks?.title ?? "Course"
  const moduleTitle = lesson.chapters?.modules?.title ?? ""
  const chapterTitle = lesson.chapters?.title ?? ""

  return (
    <div className="flex flex-1 min-w-0">
      {/* LEFT SIDEBAR */}
      <aside className="hidden lg:flex lg:w-72 flex-col border-r border-input bg-background/50">
        <div className="p-4 space-y-4">
          <div>
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Course</h2>
            <div className="text-sm text-muted-foreground">{trackTitle}</div>
          </div>
          <div className="p-3 rounded-lg border border-input/50 bg-muted/30">
            <div className="text-xs text-muted-foreground">{moduleTitle}</div>
            <div className="text-lg font-semibold mt-1">{chapterTitle}</div>
          </div>

          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Lessons</h2>
          <ScrollArea className="flex-1">
            <div className="space-y-1">
              {chapterLessons.map((l) => {
                const active = l.id === lesson.id
                return (
                  <button
                    key={l.id}
                    onClick={() => router.push(`/lesson/${l.id}`)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      active
                        ? "bg-accent text-accent-foreground font-medium"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    }`}
                  >
                    {l.status === "completed" ? (
                      <Check className="h-4 w-4 fill-green-500" />
                    ) : (
                      <List className="h-4 w-4 opacity-40" />
                    )}
                    <span className={active ? "font-medium" : "font-normal"}>{l.title}</span>
                  </button>
                )
              })}
            </div>
          </ScrollArea>

          <div className="mt-4 border-t border-input pt-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Previous</span>
              {prevLesson ? (
                <button
                  onClick={(e) => { e.stopPropagation(); router.push(`/lesson/${prevLesson.id}`) }}
                  className="text-primary underline underline-offset-4"
                >
                  {prevLesson.title}
                </button>
              ) : (
                <span className="opacity-50">—</span>
              )}
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground mt-2">
              <span>Next</span>
              {nextLesson ? (
                <button
                  onClick={(e) => { e.stopPropagation(); router.push(`/lesson/${nextLesson.id}`) }}
                  className="text-primary underline underline-offset-4"
                >
                  {nextLesson.title}
                </button>
              ) : (
                <span className="opacity-50">—</span>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-10 flex h-12 items-center justify-between border-b border-input bg-background/80 backdrop-blur px-6">
          <div className="flex items-center gap-3">
            <Badge variant="outline" size="sm">{lesson.difficulty}</Badge>
            <Badge variant="secondary" size="sm">{lesson.estimated_minutes} min</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Target">
              <Target className="h-4 w-4" />
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight mb-2">{lesson.title}</h1>
            <p className="text-muted-foreground mb-6">{lesson.summary}</p>

            <Tabs
              defaultValue="content"
              onValueChange={(v: string) => setActiveTab(v as any)}
              className="w-full"
            >
              <TabsList className="w-full">
                <TabsTrigger value="content">Content</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
                <TabsTrigger value="exercise">Exercise</TabsTrigger>
              </TabsList>

              <TabsContent value="content" className="mt-4 space-y-6">
                <section className="prose prose-lg dark:prose-invert max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {lesson.content}
                  </ReactMarkdown>
                </section>

                {videos.length > 0 && (
                  <section className="mt-8 border rounded-xl border-input p-6 bg-muted/30">
                    <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                      <Video className="h-4 w-4" /> Video Resources
                    </h3>
                    <div className="space-y-4">
                      {videos.map((v) => (
                        <VideoCard key={v.id} video={v} userId={userId} />
                      ))}
                    </div>
                  </section>
                )}

                {resources.length > 0 && (
                  <section className="mt-8">
                    <h3 className="text-sm font-semibold mb-3">Free Resources</h3>
                    <ul className="space-y-2 text-sm">
                      {resources.map((r) => (
                        <li key={r.id} className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <a
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary underline underline-offset-4 hover:text-primary/90 truncate max-w-xs"
                          >
                            {r.title}
                          </a>
                          <span className="ml-auto text-xs text-muted-foreground">{r.type}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </TabsContent>

              <TabsContent value="notes" className="mt-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold">Personal notes</h3>
                    <Button size="sm" disabled={saving} onClick={saveNotes}>
                      {saving ? "Saving…" : <Save className="mr-2 h-4 w-4" />} Save
                    </Button>
                  </div>
                  <Textarea
                    value={notes}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNotes(e.target.value)}
                    placeholder="Take notes in Markdown…"
                    className="h-96 font-mono text-sm"
                  />
                  <p className="text-xs text-muted-foreground">
                    Notes autosave and sync across your devices.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="exercise" className="mt-4 space-y-4">
                <h3 className="text-sm font-semibold">Knowledge check</h3>
                {questions.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No assessment for this lesson yet.</p>
                ) : (
                  <div className="space-y-4">
                    {questions.map((q) => (
                      <Card key={q.id} className="p-4">
                        <div className="text-sm">{q.question}</div>
                        {q.type === "multiple_choice" && Array.isArray(q.options) && (
                          <div className="mt-3 space-y-2">
                            {q.options.map((o: string, i: number) => (
                              <button
                                key={i}
                                className="w-full flex items-start gap-2 rounded-lg border border-input px-3 py-2 text-left text-sm hover:bg-accent transition-colors"
                              >
                                <input type="radio" name={`q-${q.id}`} className="mt-1" />
                                <span>{o}</span>
                              </button>
                            ))}
                          </div>
                        )}
                        {q.type === "written" && (
                          <Textarea value="" onChange={() => {}} placeholder="Write your answer…" className="mt-2" />
                        )}
                        <Button size="sm" variant="outline">Check answer</Button>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <footer className="sticky bottom-0 z-20 flex items-center justify-between border-t border-input bg-background/90 backdrop-blur px-6 py-4">
          <div className="flex items-center gap-3">
            {prevLesson && (
              <Button variant="outline" size="sm" onClick={() => router.push(`/lesson/${prevLesson.id}`)}>
                <ChevronLeft className="h-4 w-4 mr-2" /> Previous
              </Button>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Button size="sm" onClick={markComplete}>
              {progress?.status === "completed" ? <Check className="mr-2 h-4 w-4" /> : null}
              Mark complete
            </Button>
            {nextLesson && (
              <Button asChild size="sm">
                <a href={`/lesson/${nextLesson.id}`}>Next lesson <ChevronRight className="ml-2 h-4 w-4" /></a>
              </Button>
            )}
          </div>
        </footer>
      </main>

      {/* RIGHT SIDEBAR (mobile sheet) */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="absolute top-4 right-4 z-20">
              <List className="h-4 w-4" /> Outline
            </Button>
          </SheetTrigger>
          <SheetContent className="sm:max-w-[400px]">
            <SheetHeader>
              <SheetTitle>Lesson outline</SheetTitle>
            </SheetHeader>
            <ScrollArea className="h-[60vh] p-4 space-y-4">
              <div>
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">Estimated time</div>
                <div className="text-sm">{lesson.estimated_minutes} min</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">Key sections</div>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {(lesson.content as string)
                    .split("\n")
                    .filter((line: string) => line.startsWith("## "))
                    .map((h: string, i: number) => (
                      <li key={i}>{h.replace("## ", "")}</li>
                    ))}
                </ul>
              </div>
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}

function VideoCard({ video, userId }: { video: any; userId: string | undefined }) {
  return (
    <div className="rounded-lg border border-input bg-background p-4">
      <div className="relative aspect-video w-full rounded-lg bg-black overflow-hidden mb-3">
        <iframe
          src={`https://www.youtube.com/embed/${video.youtube_id}?enablejsapi=1`}
          title={video.title}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div>
        <div className="text-sm font-medium">{video.title}</div>
        <div className="text-xs text-muted-foreground">{video.channel}</div>
      </div>
    </div>
  )
}
