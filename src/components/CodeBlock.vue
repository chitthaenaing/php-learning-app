<script setup lang="ts">
import { onMounted, ref } from 'vue'
import hljs from 'highlight.js/lib/core'
import php from 'highlight.js/lib/languages/php'
import json from 'highlight.js/lib/languages/json'
import bash from 'highlight.js/lib/languages/bash'
import 'highlight.js/styles/github-dark.css'

hljs.registerLanguage('php', php)
hljs.registerLanguage('json', json)
hljs.registerLanguage('bash', bash)

const props = defineProps<{
  code: string
  title?: string
  filename?: string
  output?: string
}>()

const codeRef = ref<HTMLElement | null>(null)
const copied = ref(false)

function detectLanguage(code: string, filename?: string): string {
  if (filename?.endsWith('.json')) return 'json'
  if (code.trimStart().startsWith('#') || code.includes('curl ')) return 'bash'
  if (code.includes('<?php') || code.includes('namespace ') || code.includes('public function')) return 'php'
  return 'php'
}

onMounted(() => {
  if (codeRef.value) {
    hljs.highlightElement(codeRef.value)
  }
})

async function copyCode() {
  await navigator.clipboard.writeText(props.code)
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}
</script>

<template>
  <div class="code-block">
    <div class="code-header">
      <div class="code-meta">
        <span v-if="filename" class="filename">{{ filename }}</span>
        <span v-else-if="title" class="filename">{{ title }}</span>
      </div>
      <button class="copy-btn" @click="copyCode">
        {{ copied ? 'Copied!' : 'Copy' }}
      </button>
    </div>
    <pre><code ref="codeRef" :class="`language-${detectLanguage(code, filename)}`">{{ code }}</code></pre>
    <div v-if="output" class="code-output">
      <span class="output-label">Expected output</span>
      <pre>{{ output }}</pre>
    </div>
  </div>
</template>

<style scoped>
.code-block {
  margin: 1.25rem 0;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--border);
  background: var(--code-bg);
}

.code-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid var(--border);
}

.filename {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-muted);
}

.copy-btn {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-muted);
  padding: 0.25rem 0.75rem;
  border-radius: 6px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.15s;
}

.copy-btn:hover {
  color: var(--text);
  border-color: var(--accent);
}

.code-block pre {
  margin: 0;
  padding: 1rem 1.25rem;
  overflow-x: auto;
}

.code-block code {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  line-height: 1.6;
}

.code-output {
  border-top: 1px solid var(--border);
  padding: 0.75rem 1.25rem;
  background: rgba(34, 197, 94, 0.05);
}

.output-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--success);
  font-weight: 600;
}

.code-output pre {
  margin: 0.5rem 0 0;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-muted);
  white-space: pre-wrap;
}
</style>
