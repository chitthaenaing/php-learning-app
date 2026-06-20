<script setup lang="ts">
import { curriculum } from '../data/curriculum'
import { useProgress } from '../composables/useProgress'

const { percentComplete, completedCount, totalLessons, moduleProgress, resetProgress } =
  useProgress()

const totalDuration = curriculum.reduce(
  (sum, mod) =>
    sum +
    mod.lessons.reduce((s, l) => s + parseInt(l.duration), 0),
  0,
)
</script>

<template>
  <div class="home">
    <header class="hero">
      <div class="hero-badge">PHP → Yii REST API</div>
      <h1>Learn PHP for Building REST APIs</h1>
      <p class="hero-desc">
        A structured path from PHP basics to production-ready Yii REST APIs.
        {{ totalLessons }} lessons covering everything you need.
      </p>
      <div class="hero-stats">
        <div class="stat">
          <span class="stat-value">{{ totalLessons }}</span>
          <span class="stat-label">Lessons</span>
        </div>
        <div class="stat">
          <span class="stat-value">{{ curriculum.length }}</span>
          <span class="stat-label">Modules</span>
        </div>
        <div class="stat">
          <span class="stat-value">~{{ totalDuration }}m</span>
          <span class="stat-label">Content</span>
        </div>
        <div class="stat">
          <span class="stat-value">{{ percentComplete }}%</span>
          <span class="stat-label">Your Progress</span>
        </div>
      </div>
    </header>

    <section class="learning-path">
      <h2>Learning Path</h2>
      <p class="section-desc">
        Work through modules in order. Each builds on the previous — PHP fundamentals
        first, then OOP, web/API skills, REST concepts, and finally Yii framework.
      </p>

      <div class="module-grid">
        <router-link
          v-for="(mod, index) in curriculum"
          :key="mod.id"
          :to="`/module/${mod.slug}`"
          class="module-card"
        >
          <div class="card-header">
            <span class="card-step">Module {{ index + 1 }}</span>
            <span class="card-icon">{{ mod.icon }}</span>
          </div>
          <h3>{{ mod.title }}</h3>
          <p>{{ mod.description }}</p>
          <div class="card-footer">
            <span>{{ mod.lessons.length }} lessons</span>
            <div class="card-progress">
              <div
                class="card-progress-fill"
                :style="{ width: `${moduleProgress(mod.id).percent}%` }"
              />
            </div>
            <span>{{ moduleProgress(mod.id).percent }}%</span>
          </div>
        </router-link>
      </div>
    </section>

    <section class="setup-section">
      <h2>Before You Start</h2>
      <div class="setup-grid">
        <div class="setup-card">
          <h3>1. Install PHP 8.2+</h3>
          <code>brew install php</code>
          <p>Or use Laragon/XAMPP on Windows, apt on Linux.</p>
        </div>
        <div class="setup-card">
          <h3>2. Install Composer</h3>
          <code>brew install composer</code>
          <p>PHP's dependency manager — required for Yii.</p>
        </div>
        <div class="setup-card">
          <h3>3. Verify Installation</h3>
          <code>php -v && composer -V</code>
          <p>Run example code from lessons with <code>php filename.php</code></p>
        </div>
      </div>
    </section>

    <section v-if="completedCount > 0" class="progress-section">
      <div class="progress-actions">
        <p>You've completed {{ completedCount }} of {{ totalLessons }} lessons.</p>
        <button class="btn btn-secondary btn-sm" @click="resetProgress">Reset Progress</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  max-width: 960px;
  margin: 0 auto;
  padding: 2.5rem 2rem 4rem;
}

.hero {
  margin-bottom: 3rem;
}

.hero-badge {
  display: inline-block;
  padding: 0.3rem 0.75rem;
  background: rgba(99, 102, 241, 0.15);
  color: var(--accent);
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.hero h1 {
  font-size: 2.25rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 0.75rem;
  letter-spacing: -0.02em;
}

.hero-desc {
  font-size: 1.05rem;
  color: var(--text-muted);
  line-height: 1.6;
  max-width: 640px;
}

.hero-stats {
  display: flex;
  gap: 2rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text);
}

.stat-label {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.learning-path h2,
.setup-section h2 {
  font-size: 1.35rem;
  margin-bottom: 0.5rem;
}

.section-desc {
  color: var(--text-muted);
  margin-bottom: 1.5rem;
  line-height: 1.5;
}

.module-grid {
  display: grid;
  gap: 1rem;
}

.module-card {
  display: block;
  padding: 1.25rem 1.5rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.15s, transform 0.15s;
}

.module-card:hover {
  border-color: var(--accent);
  transform: translateY(-1px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.card-step {
  font-size: 0.75rem;
  color: var(--accent);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.card-icon {
  font-size: 1.5rem;
}

.module-card h3 {
  font-size: 1.1rem;
  margin-bottom: 0.35rem;
}

.module-card p {
  font-size: 0.9rem;
  color: var(--text-muted);
  line-height: 1.5;
  margin-bottom: 1rem;
}

.card-footer {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.card-progress {
  flex: 1;
  height: 3px;
  background: var(--border);
  border-radius: 2px;
  overflow: hidden;
}

.card-progress-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 2px;
}

.setup-section {
  margin-top: 3rem;
}

.setup-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}

.setup-card {
  padding: 1.25rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
}

.setup-card h3 {
  font-size: 0.95rem;
  margin-bottom: 0.75rem;
}

.setup-card code {
  display: block;
  padding: 0.5rem 0.75rem;
  background: var(--code-bg);
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  margin-bottom: 0.75rem;
}

.setup-card p {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.4;
}

.progress-section {
  margin-top: 2rem;
  padding: 1rem;
  background: var(--surface);
  border-radius: 8px;
  border: 1px solid var(--border);
}

.progress-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.progress-actions p {
  color: var(--text-muted);
  font-size: 0.9rem;
}
</style>
