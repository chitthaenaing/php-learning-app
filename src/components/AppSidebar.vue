<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { curriculum } from '../data/curriculum'
import { useProgress } from '../composables/useProgress'

const route = useRoute()
const { isLessonComplete, moduleProgress, percentComplete } = useProgress()

const isOpen = defineModel<boolean>('open', { default: true })

const currentSlug = computed(() => {
  if (route.name === 'lesson') return route.params.slug as string
  if (route.name === 'module') return route.params.slug as string
  return null
})
</script>

<template>
  <aside class="sidebar" :class="{ collapsed: !isOpen }">
    <div class="sidebar-header">
      <router-link to="/" class="logo">
        <span class="logo-icon">{</span>
        <span v-if="isOpen" class="logo-text">PHP → Yii API</span>
      </router-link>
      <button class="toggle-btn" aria-label="Toggle sidebar" @click="isOpen = !isOpen">
        {{ isOpen ? '←' : '→' }}
      </button>
    </div>

    <div v-if="isOpen" class="progress-summary">
      <div class="progress-bar-track">
        <div class="progress-bar-fill" :style="{ width: `${percentComplete}%` }" />
      </div>
      <span class="progress-label">{{ percentComplete }}% complete</span>
    </div>

    <nav v-if="isOpen" class="nav">
      <router-link to="/" class="nav-home" :class="{ active: route.name === 'home' }">
        Dashboard
      </router-link>

      <div v-for="mod in curriculum" :key="mod.id" class="nav-module">
        <router-link
          :to="`/module/${mod.slug}`"
          class="module-link"
          :class="{ active: currentSlug === mod.slug }"
        >
          <span class="module-icon">{{ mod.icon }}</span>
          <span class="module-info">
            <span class="module-title">{{ mod.title }}</span>
            <span class="module-progress">
              {{ moduleProgress(mod.id).completed }}/{{ moduleProgress(mod.id).total }}
            </span>
          </span>
        </router-link>

        <div class="lesson-list">
          <router-link
            v-for="lesson in mod.lessons"
            :key="lesson.id"
            :to="`/lesson/${lesson.slug}`"
            class="lesson-link"
            :class="{ active: currentSlug === lesson.slug }"
          >
            <span
              class="lesson-status"
              :class="{ done: isLessonComplete(lesson.id) }"
            />
            <span class="lesson-title">{{ lesson.title }}</span>
          </router-link>
        </div>
      </div>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 280px;
  min-width: 280px;
  height: 100vh;
  position: sticky;
  top: 0;
  background: var(--sidebar-bg);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: width 0.2s, min-width 0.2s;
}

.sidebar.collapsed {
  width: 56px;
  min-width: 56px;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border-bottom: 1px solid var(--border);
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: var(--text);
  font-weight: 700;
  font-size: 0.95rem;
}

.logo-icon {
  font-family: var(--font-mono);
  color: var(--accent);
  font-size: 1.25rem;
}

.toggle-btn {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-muted);
  width: 28px;
  height: 28px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.75rem;
}

.progress-summary {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--border);
}

.progress-bar-track {
  height: 4px;
  background: var(--border);
  border-radius: 2px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 2px;
  transition: width 0.3s;
}

.progress-label {
  font-size: 0.7rem;
  color: var(--text-muted);
  margin-top: 0.35rem;
  display: block;
}

.nav {
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem 0;
}

.nav-home {
  display: block;
  padding: 0.6rem 1rem;
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 500;
}

.nav-home.active,
.nav-home:hover {
  color: var(--text);
  background: var(--surface-hover);
}

.nav-module {
  margin-top: 0.25rem;
}

.module-link {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 1rem;
  text-decoration: none;
  color: var(--text);
  font-size: 0.85rem;
  font-weight: 600;
}

.module-link.active,
.module-link:hover {
  background: var(--surface-hover);
}

.module-icon {
  font-size: 1rem;
}

.module-info {
  display: flex;
  flex-direction: column;
}

.module-title {
  line-height: 1.3;
}

.module-progress {
  font-size: 0.7rem;
  color: var(--text-muted);
  font-weight: 400;
}

.lesson-list {
  padding-left: 0.5rem;
}

.lesson-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1rem 0.4rem 1.75rem;
  text-decoration: none;
  color: var(--text-muted);
  font-size: 0.8rem;
  line-height: 1.3;
}

.lesson-link.active {
  color: var(--accent);
  background: rgba(99, 102, 241, 0.08);
}

.lesson-link:hover {
  color: var(--text);
  background: var(--surface-hover);
}

.lesson-status {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1.5px solid var(--border);
  flex-shrink: 0;
}

.lesson-status.done {
  background: var(--success);
  border-color: var(--success);
}
</style>
