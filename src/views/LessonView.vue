<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { findLesson, getAdjacentLessons } from '../data/curriculum'
import { useProgress } from '../composables/useProgress'
import CodeBlock from '../components/CodeBlock.vue'
import QuizSection from '../components/QuizSection.vue'

const route = useRoute()
const router = useRouter()
const { isLessonComplete, markLessonComplete, saveQuizScore, getQuizScore } = useProgress()

const result = computed(() => findLesson(route.params.slug as string))
const adjacent = computed(() =>
  result.value ? getAdjacentLessons(result.value.lesson.slug) : { prev: null, next: null },
)

const markedComplete = ref(false)

function onQuizComplete(score: number) {
  if (!result.value) return
  saveQuizScore(result.value.lesson.id, score)
  if (score >= 50) {
    markLessonComplete(result.value.lesson.id)
    markedComplete.value = true
  }
}

function markAsComplete() {
  if (!result.value) return
  markLessonComplete(result.value.lesson.id)
  markedComplete.value = true
}
</script>

<template>
  <div v-if="result" class="lesson-view">
    <nav class="breadcrumb">
      <router-link to="/">Dashboard</router-link>
      <span>/</span>
      <router-link :to="`/module/${result.module.slug}`">{{ result.module.title }}</router-link>
      <span>/</span>
      <span>{{ result.lesson.title }}</span>
    </nav>

    <header class="lesson-header">
      <div class="lesson-meta">
        <span class="module-badge">{{ result.module.icon }} {{ result.module.title }}</span>
        <span class="duration">{{ result.lesson.duration }}</span>
      </div>
      <h1>{{ result.lesson.title }}</h1>
      <p class="summary">{{ result.lesson.summary }}</p>
    </header>

    <article class="lesson-content" v-html="result.lesson.content" />

    <section v-if="result.lesson.codeExamples.length" class="examples-section">
      <h2>Code Examples</h2>
      <p class="section-note">
        Copy these examples and run them locally with
        <code>php filename.php</code>. Install PHP 8.2+ first.
      </p>
      <CodeBlock
        v-for="(example, i) in result.lesson.codeExamples"
        :key="i"
        :code="example.code"
        :title="example.title"
        :filename="example.filename"
        :output="example.output"
      />
    </section>

    <section class="takeaways-section">
      <h2>Key Takeaways</h2>
      <ul class="takeaways-list">
        <li v-for="(item, i) in result.lesson.keyTakeaways" :key="i">{{ item }}</li>
      </ul>
    </section>

    <section class="yii-section">
      <h2>Why This Matters for Yii</h2>
      <p>{{ result.lesson.yiiRelevance }}</p>
    </section>

    <QuizSection
      v-if="result.lesson.quiz.length"
      :questions="result.lesson.quiz"
      :lesson-id="result.lesson.id"
      @complete="onQuizComplete"
    />

    <div class="lesson-actions">
      <div class="completion-area">
        <span
          v-if="isLessonComplete(result.lesson.id) || markedComplete"
          class="complete-badge"
        >
          ✓ Lesson completed
        </span>
        <span v-else-if="getQuizScore(result.lesson.id) !== null" class="quiz-score">
          Quiz score: {{ getQuizScore(result.lesson.id) }}%
        </span>
        <button
          v-if="!isLessonComplete(result.lesson.id) && !markedComplete"
          class="btn btn-secondary btn-sm"
          @click="markAsComplete"
        >
          Mark as complete
        </button>
      </div>

      <div class="nav-buttons">
        <button
          v-if="adjacent.prev"
          class="btn btn-secondary"
          @click="router.push(`/lesson/${adjacent.prev.slug}`)"
        >
          ← {{ adjacent.prev.title }}
        </button>
        <button
          v-if="adjacent.next"
          class="btn btn-primary"
          @click="router.push(`/lesson/${adjacent.next.slug}`)"
        >
          {{ adjacent.next.title }} →
        </button>
      </div>
    </div>
  </div>

  <div v-else class="not-found">
    <h1>Lesson not found</h1>
    <router-link to="/" class="btn btn-primary">Back to Dashboard</router-link>
  </div>
</template>

<style scoped>
.lesson-view {
  max-width: 760px;
  margin: 0 auto;
  padding: 2rem 2rem 4rem;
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

.lesson-meta {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin-bottom: 0.75rem;
}

.module-badge {
  font-size: 0.8rem;
  color: var(--accent);
  font-weight: 500;
}

.duration {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.lesson-header h1 {
  font-size: 1.85rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 0.5rem;
  letter-spacing: -0.02em;
}

.summary {
  color: var(--text-muted);
  font-size: 1.05rem;
  line-height: 1.5;
}

.lesson-content :deep(h3) {
  font-size: 1.1rem;
  margin: 1.75rem 0 0.75rem;
  color: var(--text);
}

.lesson-content :deep(p) {
  line-height: 1.7;
  margin-bottom: 0.75rem;
  color: var(--text-secondary);
}

.lesson-content :deep(ul),
.lesson-content :deep(ol) {
  margin: 0.5rem 0 1rem 1.25rem;
  line-height: 1.7;
  color: var(--text-secondary);
}

.lesson-content :deep(li) {
  margin-bottom: 0.35rem;
}

.lesson-content :deep(code) {
  font-family: var(--font-mono);
  font-size: 0.85em;
  padding: 0.15rem 0.4rem;
  background: var(--code-bg);
  border-radius: 4px;
  color: var(--accent-light);
}

.lesson-content :deep(pre) {
  background: var(--code-bg);
  padding: 1rem;
  border-radius: 8px;
  overflow-x: auto;
  margin: 0.75rem 0;
}

.lesson-content :deep(pre code) {
  padding: 0;
  background: none;
}

.lesson-content :deep(a) {
  color: var(--accent);
}

.lesson-content :deep(strong) {
  color: var(--text);
}

.examples-section,
.takeaways-section,
.yii-section {
  margin-top: 2.5rem;
}

.examples-section h2,
.takeaways-section h2,
.yii-section h2 {
  font-size: 1.25rem;
  margin-bottom: 0.75rem;
}

.section-note {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.takeaways-list {
  list-style: none;
  padding: 0;
}

.takeaways-list li {
  padding: 0.6rem 0 0.6rem 1.5rem;
  position: relative;
  line-height: 1.5;
  color: var(--text-secondary);
  border-bottom: 1px solid var(--border);
}

.takeaways-list li::before {
  content: '→';
  position: absolute;
  left: 0;
  color: var(--accent);
}

.yii-section p {
  padding: 1rem 1.25rem;
  background: rgba(99, 102, 241, 0.08);
  border-left: 3px solid var(--accent);
  border-radius: 0 8px 8px 0;
  line-height: 1.6;
  color: var(--text-secondary);
}

.lesson-actions {
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
}

.completion-area {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.complete-badge {
  color: var(--success);
  font-weight: 600;
  font-size: 0.9rem;
}

.quiz-score {
  color: var(--text-muted);
  font-size: 0.85rem;
}

.nav-buttons {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.not-found {
  text-align: center;
  padding: 4rem 2rem;
}
</style>
