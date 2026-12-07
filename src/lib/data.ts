import { createClient } from "@/lib/supabase/server"

export async function getDashboardStats() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null

  const [progressRes, videosRes, notesRes, sessionsRes, tracksRes] =
    await Promise.all([
      supabase.from("lesson_progress").select("*, lessons(*, chapters(*, modules(*)))").eq("user_id", user.id),
      supabase.from("video_progress").select("*").eq("user_id", user.id),
      supabase.from("notes").select("*").eq("user_id", user.id).order("updated_at", { ascending: false }).limit(5),
      supabase.from("learning_sessions").select("*").eq("user_id", user.id).order("started_at", { ascending: false }).limit(30),
      supabase.from("learning_tracks").select("*").order("order_index"),
    ])

  const progress = progressRes.data ?? []
  const completed = progress.filter((p: any) => p.status === "completed").length
  const totalLessons = tracksRes.data?.reduce((acc: number, t: any) => acc + 0, 0) || 0

  const totalSeconds = sessionsRes.data?.reduce((acc: number, s: any) => acc + (s.duration_seconds || 0), 0) || 0
  const hours = Math.round(totalSeconds / 3600)

  // Streak calculation from daily_goals
  const [goalsRes] = await Promise.all([
    supabase.from("daily_goals").select("*").eq("user_id", user.id).order("date", { ascending: false }).limit(60),
  ])
  const goals = goalsRes.data ?? []
  let streak = 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  for (let i = 0; i < goals.length; i++) {
    const d = new Date(goals[i].date)
    d.setHours(0, 0, 0, 0)
    const expected = new Date(today)
    expected.setDate(today.getDate() - i)
    if (d.getTime() === expected.getTime() && goals[i].completed) {
      streak++
    } else {
      break
    }
  }

  return {
    user,
    totalLessons: progress.length,
    completedLessons: completed,
    completionPercentage: progress.length ? Math.round((completed / progress.length) * 100) : 0,
    totalHours: hours,
    streak,
    recentNotes: notesRes.data ?? [],
    recentSessions: sessionsRes.data ?? [],
    tracks: tracksRes.data ?? [],
    videoProgress: videosRes.data ?? [],
  }
}

export async function getRoadmap() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const [tracks, modules, chapters, lessons, progress] = await Promise.all([
    supabase.from("learning_tracks").select("*").order("order_index"),
    supabase.from("modules").select("*").order("order_index"),
    supabase.from("chapters").select("*").order("order_index"),
    supabase.from("lessons").select("*").order("order_index"),
    user ? supabase.from("lesson_progress").select("lesson_id, status").eq("user_id", user.id) : Promise.resolve({ data: [] }),
  ])

  const progressMap = new Map((progress.data ?? []).map((p: any) => [p.lesson_id, p.status]))

  return {
    tracks: (tracks.data ?? []).map((track: any) => ({
      ...track,
      modules: (modules.data ?? []).filter((m: any) => m.track_id === track.id).map((module: any) => ({
        ...module,
        chapters: (chapters.data ?? []).filter((c: any) => c.module_id === module.id).map((chapter: any) => ({
          ...chapter,
          lessons: (lessons.data ?? []).filter((ls: any) => ls.chapter_id === chapter.id).map((ls: any) => ({
            ...ls,
            status: progressMap.get(ls.id) || "locked",
          })),
        })),
      })),
    })),
    user,
  }
}

export async function getLesson(lessonId: string) {
  const supabase = await createClient()
  const [lessonRes, videosRes, resourcesRes, questionsRes] = await Promise.all([
    supabase.from("lessons").select("*, chapters(*, modules(*, learning_tracks(*)))").eq("id", lessonId).single(),
    supabase.from("videos").select("*").eq("lesson_id", lessonId).order("order_index"),
    supabase.from("lesson_resources").select("*").eq("lesson_id", lessonId),
    supabase.from("quiz_questions").select("*, quizzes(*)").eq("quizzes.lesson_id", lessonId),
  ])
  const lesson = lessonRes.data
  let chapterLessons: any[] = []
  if (lesson?.chapter_id) {
    const { data } = await supabase.from("lessons").select("*").eq("chapter_id", lesson.chapter_id).order("order_index")
    chapterLessons = data ?? []
  }
  return { lesson, chapterLessons, videos: videosRes.data ?? [], resources: resourcesRes.data ?? [], questions: questionsRes.data ?? [] }
}

export async function getPracticeProblems() {
  const supabase = await createClient()
  const { data: problems } = await supabase.from("practice_problems").select("*").eq("is_published", true).order("difficulty")
  const { data: attempts } = await supabase.from("problem_attempts").select("*")
  return { problems: problems ?? [], attempts: attempts ?? [] }
}

export async function getFlashcardsDue() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return []
  const now = new Date().toISOString()
  const { data } = await supabase
    .from("flashcard_reviews")
    .select("*, flashcards(*)")
    .eq("user_id", user.id)
    .lte("due_date", now)
    .order("due_date", { ascending: true })
    .limit(20)
  return data ?? []
}
