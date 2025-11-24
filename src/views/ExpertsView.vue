<template>
  <section>
    <h2>Experts</h2>
    <form @submit.prevent="add" style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1rem">
      <input v-model="form.name" placeholder="Nome" />
      <input v-model="form.field" placeholder="Área" />
      <input v-model="form.email" placeholder="Email" />
      <button>Adicionar</button>
    </form>
    <p v-if="error" style="color:#c00">{{ error }}</p>
    <ul>
      <li v-for="e in experts" :key="e._id">{{ e.name }} — {{ e.field }} — {{ e.email }}</li>
    </ul>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getExperts, createExpert } from '../api/client'
const experts = ref([])
const error = ref('')
const form = ref({ name: '', field: '', email: '' })

async function load() {
  try { experts.value = await getExperts() } catch (e) { error.value = 'Falha a carregar experts' }
}
async function add() {
  error.value = ''
  try { await createExpert(form.value); form.value = { name:'', field:'', email:'' }; await load() } catch (e) { error.value = 'Falha a adicionar' }
}
onMounted(load)
</script>
