<template>
  <section style="max-width:420px;margin:0 auto">
    <h2>Login</h2>
    <form @submit.prevent="onSubmit" style="display:grid;gap:.75rem">
      <label>
        Utilizador
        <input v-model="username" />
      </label>
      <label>
        Palavra-passe
        <input v-model="password" type="password" />
      </label>
      <button>Entrar</button>
      <p v-if="error" style="color:#c00">{{ error }}</p>
      <p v-if="message" style="color:#090">{{ message }}</p>
    </form>
  </section>
  
</template>

<script setup>
import { ref } from 'vue'
import { login } from '../api/client'

const username = ref('admin')
const password = ref('admin')
const error = ref('')
const message = ref('')

async function onSubmit() {
  error.value = ''
  message.value = ''
  try {
    const { token, user } = await login(username.value, password.value)
    localStorage.setItem('token', token)
    message.value = `Bem-vindo, ${user?.name ?? 'Admin'}!`
  } catch (e) {
    error.value = 'Credenciais inválidas'
  }
}
</script>
