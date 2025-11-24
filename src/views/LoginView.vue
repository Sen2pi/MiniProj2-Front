<template>
  <section class="login">
    <div class="card">
      <img :src="logo" alt="Animalec" class="hero" />
      <h2>Bem-vindo ao ANIMALEC</h2>
      <form @submit.prevent="onSubmit" class="form">
        <label>
          Utilizador
          <input v-model="username" placeholder="admin" />
        </label>
        <label>
          Palavra-passe
          <input v-model="password" type="password" placeholder="admin" />
        </label>
        <button class="btn">Entrar</button>
      </form>
      <p v-if="error" class="error">{{ error }}</p>
      <p v-if="message" class="ok">{{ message }}</p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../api/client'
import { setToken } from '../stores/auth'
const logo = '/animalec.png'

const username = ref('admin')
const password = ref('admin')
const error = ref('')
const message = ref('')
const router = useRouter()

async function onSubmit() {
  error.value = ''
  message.value = ''
  try {
    const { token, user } = await login(username.value, password.value)
    setToken(token)
    message.value = `Bem-vindo, ${user?.name ?? 'Admin'}!`
    router.push('/animals')
  } catch (e) {
    error.value = 'Credenciais inválidas'
  }
}
</script>

<style>
.login { min-height: calc(100vh - 64px); display:grid; place-items:center; background: var(--beige); }
.card { width: min(520px, 92vw); background: #fff; border-radius: 16px; box-shadow: 0 8px 24px rgba(0,0,0,0.1); padding: 1.25rem; text-align:center; }
.hero { width:72px; height:72px; object-fit:contain; margin: .25rem auto 1rem; }
.form { display:grid; gap: .75rem; text-align:left; }
.form input { width:100%; padding:.5rem .75rem; border:1px solid #ddd; border-radius:8px; }
.btn { margin-top:.5rem; background: var(--olive); color:#fff; border:none; padding:.5rem 1rem; border-radius:8px; width:100%; }
.btn:hover { background: var(--olive-dark); }
.error { color:#c00; margin-top:.5rem; }
.ok { color:#090; margin-top:.25rem; }
</style>
