import type { Module } from '../types'
import { fundamentalsModule } from './modules/fundamentals'
import { oopModule } from './modules/oop'
import { webApiModule } from './modules/web-api'
import { restModule } from './modules/rest'
import { yiiModule } from './modules/yii'

export const curriculum: Module[] = [
  fundamentalsModule,
  oopModule,
  webApiModule,
  restModule,
  yiiModule,
]

export function findModule(slug: string): Module | undefined {
  return curriculum.find((m) => m.slug === slug)
}

export function findLesson(slug: string): { module: Module; lesson: Module['lessons'][0] } | undefined {
  for (const mod of curriculum) {
    const lesson = mod.lessons.find((l) => l.slug === slug)
    if (lesson) return { module: mod, lesson }
  }
  return undefined
}

export function getAllLessons() {
  return curriculum.flatMap((mod) =>
    mod.lessons.map((lesson) => ({ ...lesson, moduleSlug: mod.slug, moduleTitle: mod.title })),
  )
}

export function getAdjacentLessons(slug: string) {
  const all = getAllLessons()
  const index = all.findIndex((l) => l.slug === slug)
  return {
    prev: index > 0 ? all[index - 1] : null,
    next: index < all.length - 1 ? all[index + 1] : null,
  }
}
