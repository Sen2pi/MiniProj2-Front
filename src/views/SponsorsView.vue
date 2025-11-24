<template>
  <section>
    <h2>Sponsors</h2>
    <form @submit.prevent="add" style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1rem">
      <input v-model="form.name" placeholder="Nome" />
      <input v-model.number="form.contribution" placeholder="Contribuição" />
      <input v-model="form.contact" placeholder="Contacto" />
      <button>Adicionar</button>
    </form>
    <p v-if="error" style="color:#c00">{{ error }}</p>
    <ul>
      <li v-for="s in sponsors" :key="s._id">{{ s.name }} — {{ s.contribution }} — {{ s.contact }}</li>
    </ul>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getSponsors, createSponsor } from '../api/client'
const sponsors = ref([])
const error = ref('')
const form = ref({ name: '', contribution: 0, contact: '' })

async function load() {
  try { sponsors.value = await getSponsors() } catch (e) { error.value = 'Falha a carregar sponsors' }
}
async function add() {
  error.value = ''
  try { await createSponsor(form.value); form.value = { name:'', contribution:0, contact:'' }; await load() } catch (e) { error.value = 'Falha a adicionar' }
}
onMounted(load)
</script>
