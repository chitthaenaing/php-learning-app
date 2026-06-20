<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { findModule } from '../data/curriculum'
import { useProgress } from '../composables/useProgress'

const route = useRoute()
const { isLessonComplete, moduleProgress } = useProgress()

const mod = computed(() => findModule(route.params.slug as string))
</script>

<template>
  <div v-if="mod" class="module-view">
    <nav class="breadcrumb">
      <router-link to="/">Dashboard</router-link>
      <span>/</span>
      <span>{{ mod.title }}</span>
    </nav>

    <header class="module-header">
      <span class="module-icon">{{ mod.icon }}</span>
      <div>
        <h1>{{ mod.title }}</h1>
        <p>{{ mod.description }}</p>
        <div class="module-meta">
          <span>{{ mod.lessons.length }} lessons</span>
          <span>{{ moduleProgress(mod.id).completed }}/{{ moduleProgress(mod.id).total }} complete</span>
        </div>
      </div>
    </header>

    <div class="lesson-cards">
      <router-link
        v-for="(lesson, index) in mod.lessons"
        :key="lesson.id"
        :to="`/lesson/${lesson.slug}`"
        class="lesson-card"
      >
        <div class="lesson-number">{{ index + 1 }}</div>
        <div class="lesson-content">
          <h3>
            {{ lesson.title }}
            <span v-if="isLessonComplete(lesson.id)" class="done-badge">✓</span>
          </h3>
          <p>{{ lesson.summary }}</p>
          <span class="lesson-duration">{{ lesson.duration }}</span>
        </div>
      </router-link>
    </div>
  </div>

  <div v-else class="not-found">
    <h1>Module not found</h1>
    <router-link to="/" class="btn btn-primary">Back to Dashboard</router-link>
  </div>
</template>

<style scoped>
.module-view {
  max-width: 760px;
  margin: 0 auto;
  padding: 2rem;
}

.breadcrumb {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
}

.breadcrumb a {
  color: var(--accent);
  text-decoration: none;
}

.breadcrumb span {
  margin: 0 0.35rem;
}

.module-header {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.module-icon {
  font-size: 2.5rem;
}

.module-header h1 {
  font-size: 1.75rem;
  margin-bottom: 0.35rem;
}

.module-header p {
  color: var(--text-muted);
  line-height: 1.5;
}

.module-meta {
  display: flex;
  gap: 1rem;
  margin-top: 0.75rem;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.lesson-cards {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.lesson-card {
  display: flex;
  gap: 1rem;
  padding: 1.25rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.15s;
}

.lesson-card:hover {
  border-color: var(--accent);
}

.lesson-number {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(99, 102, 241, 0.12);
  color: var(--accent);
  border-radius: 8px;
  font-weight: 700;
  font-size: 0.85rem;
  flex-shrink: 0;
}

.lesson-content h3 {
  font-size: 1rem;
  margin-bottom: 0.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.done-badge {
  color: var(--success);
  font-size: 0.85rem;
}

.lesson-content p {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.4;
  margin-bottom: 0.35rem;
}

.lesson-duration {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.not-found {
  text-align: center;
  padding: 4rem 2rem;
}
</style>
