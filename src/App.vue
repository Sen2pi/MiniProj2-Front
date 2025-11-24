<template>
  <div>
    <header class="header">
      <div class="brand">
        <img :src="logo" alt="Animalec" class="logo" />
        <strong>ANIMALEC</strong>
      </div>
      <nav class="nav" v-if="authed">
        <router-link to="/animals">Animais</router-link>
        <router-link to="/experts">Experts</router-link>
        <router-link to="/sponsors">Sponsors</router-link>
      </nav>
      <div class="actions">
        <router-link v-if="!authed" to="/login" class="btn">Login</router-link>
        <button v-else class="btn outline" @click="logout">Logout</button>
      </div>
    </header>
    <main class="main">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { isAuthed, setToken } from './stores/auth'
const logo = '/animalec.png'
const authed = isAuthed
const router = useRouter()

function logout() {
  setToken('')
  router.push('/login')
}
</script>

<style>
:root {
  --beige: #f5f0e6;
  --olive: #6b8e23;
  --olive-dark: #556b2f;
}
* { box-sizing: border-box; }
a { text-decoration: none; }
.header {
  display:flex; align-items:center; gap:1rem; padding: 0.75rem 1rem;
  border-bottom: 1px solid #ddd; background: var(--beige);
}
.brand { display:flex; align-items:center; gap:.5rem; }
.logo { width:32px; height:32px; object-fit:contain; }
.nav { display:flex; gap:1rem; margin-left: 1rem; }
.actions { margin-left:auto; }
.btn { background: var(--olive); color:#fff; border:none; padding:.5rem 1rem; border-radius:8px; }
.btn:hover { background: var(--olive-dark); }
.btn.outline { background: transparent; color: var(--olive); border: 2px solid var(--olive); }
.btn.outline:hover { color:#fff; background: var(--olive); }
.main { padding: 1rem; }
header a.router-link-active { font-weight: 600; }
</style>
