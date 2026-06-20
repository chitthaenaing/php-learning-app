export interface QuizOption {
  id: string
  text: string
}

export interface QuizQuestion {
  id: string
  question: string
  options: QuizOption[]
  correctOptionId: string
  explanation: string
}

export interface CodeExample {
  title: string
  code: string
  output?: string
  filename?: string
}

export interface Lesson {
  id: string
  slug: string
  title: string
  summary: string
  duration: string
  content: string
  codeExamples: CodeExample[]
  keyTakeaways: string[]
  yiiRelevance: string
  quiz: QuizQuestion[]
}

export interface Module {
  id: string
  slug: string
  title: string
  description: string
  icon: string
  lessons: Lesson[]
}

export interface ProgressState {
  completedLessons: string[]
  quizScores: Record<string, number>
}
