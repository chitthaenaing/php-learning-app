import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ModuleView from '../views/ModuleView.vue'
import LessonView from '../views/LessonView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/module/:slug', name: 'module', component: ModuleView },
    { path: '/lesson/:slug', name: 'lesson', component: LessonView },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
