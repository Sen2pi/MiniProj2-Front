import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import AnimalsView from '../views/AnimalsView.vue'

const routes = [
  { path: '/', redirect: '/animals' },
  { path: '/login', component: LoginView },
  { path: '/animals', component: AnimalsView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
