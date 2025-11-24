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

export async function registerUser({ username, name, password }) {
  const res = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, name, password })
  })
  if (!res.ok) throw new Error('Falha no registo')
  return res.json()
}

export async function getExperts() {
  const res = await fetch(`${API_URL}/experts`, {
    headers: { ...getAuthHeader() }
  })
  if (!res.ok) throw new Error('Falha a carregar experts')
  return res.json()
}

export async function createExpert(payload) {
  const res = await fetch(`${API_URL}/experts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Falha a criar expert')
  return res.json()
}

export async function getSponsors() {
  const res = await fetch(`${API_URL}/sponsors`, {
    headers: { ...getAuthHeader() }
  })
  if (!res.ok) throw new Error('Falha a carregar sponsors')
  return res.json()
}

export async function createSponsor(payload) {
  const res = await fetch(`${API_URL}/sponsors`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Falha a criar sponsor')
  return res.json()
}
