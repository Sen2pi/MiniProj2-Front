<template>
  <section style="max-width:480px;margin:0 auto">
    <h2>Registo</h2>
    <form @submit.prevent="onSubmit" style="display:grid;gap:.75rem">
      <label>
        Utilizador
        <input v-model="username" />
      </label>
      <label>
        Nome
        <input v-model="name" />
      </label>
      <label>
        Palavra-passe
        <input v-model="password" type="password" />
      </label>
      <button>Registar</button>
      <p v-if="error" style="color:#c00">{{ error }}</p>
      <p v-if="message" style="color:#090">{{ message }}</p>
    </form>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { registerUser } from '../api/client'

const username = ref('')
const name = ref('')
const password = ref('')
const error = ref('')
const message = ref('')

async function onSubmit() {
  error.value = ''
  message.value = ''
  try {
    const r = await registerUser({ username: username.value, name: name.value, password: password.value })
    message.value = `Utilizador criado: ${r.username}`
  } catch (e) {
    error.value = 'Falha no registo'
  }
}
</script>
