import { ref, computed } from 'vue'

export const authToken = ref(localStorage.getItem('token') || '')

export function setToken(token) {
  authToken.value = token || ''
  if (token) localStorage.setItem('token', token)
  else localStorage.removeItem('token')
}

export const isAuthed = computed(() => !!authToken.value)
