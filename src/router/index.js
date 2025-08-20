import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/components/Login.vue'
import Incidences from '@/views/Incidences.vue'
import control from '@/views/control.vue'
import GenerateIncidence from '@/components/GenerateIncidence.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/incidences', component: Incidences },
  { path: '/control', component: control },
  { path: '/generate_incidence', component: GenerateIncidence },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
