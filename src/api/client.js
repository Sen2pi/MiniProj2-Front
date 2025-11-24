import { API_URL } from './config'

function getAuthHeader() {
  const token = localStorage.getItem('token')
  return token ? { Authorization: token } : {}
}

export async function login(username, password) {
  const res = await fetch(`${API_URL}/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  })
  if (!res.ok) throw new Error('Falha no login')
  const data = await res.json()
  return data
}

export async function getAnimals() {
  const res = await fetch(`${API_URL}/animals`, {
    headers: { ...getAuthHeader() }
  })
  if (!res.ok) throw new Error('Falha a carregar animais')
  return res.json()
}
