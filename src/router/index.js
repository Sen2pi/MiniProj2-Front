import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import AnimalsView from '../views/AnimalsView.vue'
import RegisterView from '../views/RegisterView.vue'
import ExpertsView from '../views/ExpertsView.vue'
import SponsorsView from '../views/SponsorsView.vue'
import { isAuthed } from '../stores/auth'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: LoginView },
  { path: '/register', component: RegisterView },
  { path: '/animals', component: AnimalsView, meta: { requiresAuth: true } }
  ,{ path: '/experts', component: ExpertsView, meta: { requiresAuth: true } }
  ,{ path: '/sponsors', component: SponsorsView, meta: { requiresAuth: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  if (to.meta?.requiresAuth && !isAuthed.value) return '/login'
  if (to.path === '/login' && isAuthed.value) return '/animals'
})

export default router
