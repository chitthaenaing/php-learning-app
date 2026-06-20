import { computed, ref, watch } from 'vue'
import type { ProgressState } from '../types'
import { curriculum } from '../data/curriculum'

const STORAGE_KEY = 'php-learning-progress'

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as ProgressState
  } catch {
    /* ignore */
  }
  return { completedLessons: [], quizScores: {} }
}

const progress = ref<ProgressState>(loadProgress())

watch(
  progress,
  (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  },
  { deep: true },
)

const totalLessons = curriculum.reduce((sum, mod) => sum + mod.lessons.length, 0)

export function useProgress() {
  const completedCount = computed(() => progress.value.completedLessons.length)

  const percentComplete = computed(() =>
    totalLessons === 0 ? 0 : Math.round((completedCount.value / totalLessons) * 100),
  )

  function isLessonComplete(lessonId: string) {
    return progress.value.completedLessons.includes(lessonId)
  }

  function markLessonComplete(lessonId: string) {
    if (!progress.value.completedLessons.includes(lessonId)) {
      progress.value.completedLessons.push(lessonId)
    }
  }

  function saveQuizScore(lessonId: string, score: number) {
    progress.value.quizScores[lessonId] = Math.max(
      progress.value.quizScores[lessonId] ?? 0,
      score,
    )
  }

  function getQuizScore(lessonId: string) {
    return progress.value.quizScores[lessonId] ?? null
  }

  function resetProgress() {
    progress.value = { completedLessons: [], quizScores: {} }
  }

  function moduleProgress(moduleId: string) {
    const mod = curriculum.find((m) => m.id === moduleId)
    if (!mod) return { completed: 0, total: 0, percent: 0 }
    const total = mod.lessons.length
    const completed = mod.lessons.filter((l) =>
      progress.value.completedLessons.includes(l.id),
    ).length
    return { completed, total, percent: total ? Math.round((completed / total) * 100) : 0 }
  }

  return {
    progress,
    totalLessons,
    completedCount,
    percentComplete,
    isLessonComplete,
    markLessonComplete,
    saveQuizScore,
    getQuizScore,
    resetProgress,
    moduleProgress,
  }
}
