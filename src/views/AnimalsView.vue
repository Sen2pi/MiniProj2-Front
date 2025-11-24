<template>
  <section>
    <h2>Animais</h2>
    <button @click="load">Carregar</button>
    <ul>
      <li v-for="a in animals" :key="a._id">
        {{ a.name }} ({{ a.species }})
      </li>
    </ul>
    <p v-if="error" style="color:#c00">{{ error }}</p>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { getAnimals } from '../api/client'
const animals = ref([])
const error = ref('')

async function load() {
  error.value = ''
  try {
    animals.value = await getAnimals()
  } catch (e) {
    error.value = 'Falha a obter animais (ver token e servidor)'
  }
}
</script>
