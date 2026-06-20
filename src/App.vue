<script setup lang="ts">
import { ref } from 'vue'
import AppSidebar from './components/AppSidebar.vue'

const sidebarOpen = ref(true)
</script>

<template>
  <div class="app">
    <AppSidebar v-model:open="sidebarOpen" />
    <main class="main">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  min-height: 100vh;
}

.main {
  flex: 1;
  min-width: 0;
  overflow-y: auto;
  max-height: 100vh;
}
</style>
