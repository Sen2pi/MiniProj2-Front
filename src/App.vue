<template>
  <div>
    <header style="padding: 1rem; border-bottom: 1px solid #ddd; display:flex; gap:1rem; align-items:center;">
      <strong>ANIMALEC</strong>
      <router-link to="/">Home</router-link>
      <router-link to="/animals">Animais</router-link>
      <router-link to="/login" style="margin-left:auto">Login</router-link>
    </header>
    <main style="padding: 1rem">
      <router-view />
    </main>
  </div>
</template>

<script setup>
</script>

<style>
* { box-sizing: border-box; }
a { text-decoration: none; }
header a.router-link-active { font-weight: 600; }
</style>
