import { createRouter, createWebHistory } from 'vue-router'
import LeaguesView from '@/views/LeaguesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'leagues',
      component: LeaguesView
    }
  ]
})

export default router
