<script setup lang="ts">
import { computed, ref } from 'vue'
import type { QuizQuestion } from '../types'

const props = defineProps<{
  questions: QuizQuestion[]
  lessonId: string
}>()

const emit = defineEmits<{
  complete: [score: number]
}>()

const currentIndex = ref(0)
const selectedOption = ref<string | null>(null)
const answered = ref(false)
const correctCount = ref(0)
const finished = ref(false)

const currentQuestion = computed(() => props.questions[currentIndex.value])
const isCorrect = computed(
  () => selectedOption.value === currentQuestion.value?.correctOptionId,
)

function selectOption(optionId: string) {
  if (answered.value) return
  selectedOption.value = optionId
  answered.value = true
  if (optionId === currentQuestion.value.correctOptionId) {
    correctCount.value++
  }
}

function nextQuestion() {
  if (currentIndex.value < props.questions.length - 1) {
    currentIndex.value++
    selectedOption.value = null
    answered.value = false
  } else {
    finished.value = true
    const score = Math.round((correctCount.value / props.questions.length) * 100)
    emit('complete', score)
  }
}

function resetQuiz() {
  currentIndex.value = 0
  selectedOption.value = null
  answered.value = false
  correctCount.value = 0
  finished.value = false
}
</script>

<template>
  <section class="quiz-section">
    <h2>Quick Quiz</h2>

    <div v-if="finished" class="quiz-result">
      <div class="result-score">
        {{ correctCount }} / {{ questions.length }} correct
      </div>
      <p class="result-message">
        {{
          correctCount === questions.length
            ? 'Perfect! You nailed this lesson.'
            : correctCount >= questions.length / 2
              ? 'Good job! Review the explanations for missed questions.'
              : 'Keep studying — re-read the lesson and try again.'
        }}
      </p>
      <button class="btn btn-secondary" @click="resetQuiz">Retry Quiz</button>
    </div>

    <div v-else class="quiz-body">
      <div class="quiz-progress">
        Question {{ currentIndex + 1 }} of {{ questions.length }}
      </div>

      <p class="quiz-question">{{ currentQuestion.question }}</p>

      <div class="quiz-options">
        <button
          v-for="option in currentQuestion.options"
          :key="option.id"
          class="quiz-option"
          :class="{
            selected: selectedOption === option.id && !answered,
            correct: answered && option.id === currentQuestion.correctOptionId,
            incorrect:
              answered &&
              selectedOption === option.id &&
              option.id !== currentQuestion.correctOptionId,
          }"
          @click="selectOption(option.id)"
        >
          {{ option.text }}
        </button>
      </div>

      <div v-if="answered" class="quiz-explanation">
        <p :class="isCorrect ? 'explanation-correct' : 'explanation-wrong'">
          {{ isCorrect ? '✓ Correct!' : '✗ Not quite.' }}
        </p>
        <p>{{ currentQuestion.explanation }}</p>
        <button class="btn btn-primary" @click="nextQuestion">
          {{ currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz' }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.quiz-section {
  margin-top: 2.5rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border);
}

.quiz-section h2 {
  font-size: 1.25rem;
  margin-bottom: 1.25rem;
}

.quiz-progress {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 0.75rem;
}

.quiz-question {
  font-size: 1.05rem;
  font-weight: 500;
  margin-bottom: 1rem;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.quiz-option {
  text-align: left;
  padding: 0.85rem 1rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text);
  cursor: pointer;
  transition: all 0.15s;
  font-size: 0.95rem;
}

.quiz-option:hover:not(.correct):not(.incorrect) {
  border-color: var(--accent);
  background: var(--surface-hover);
}

.quiz-option.correct {
  border-color: var(--success);
  background: rgba(34, 197, 94, 0.1);
}

.quiz-option.incorrect {
  border-color: var(--danger);
  background: rgba(239, 68, 68, 0.1);
}

.quiz-explanation {
  margin-top: 1.25rem;
  padding: 1rem;
  background: var(--surface);
  border-radius: 8px;
  border: 1px solid var(--border);
}

.explanation-correct {
  color: var(--success);
  font-weight: 600;
}

.explanation-wrong {
  color: var(--danger);
  font-weight: 600;
}

.quiz-result {
  text-align: center;
  padding: 2rem;
  background: var(--surface);
  border-radius: 12px;
  border: 1px solid var(--border);
}

.result-score {
  font-size: 2rem;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 0.5rem;
}

.result-message {
  color: var(--text-muted);
  margin-bottom: 1.25rem;
}
</style>
