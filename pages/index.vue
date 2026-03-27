<template>
  <div>
    <h2>Welcome to 0CMS Nuxt</h2>
    <p>This is the homepage of the 0CMS Nuxt example — built with Vue and Nuxt static generation.</p>

    <h2>Featured Services</h2>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
      <div class="card">
        <img src="https://placehold.co/600x400" alt="Fast" style="width:100%;border-radius:4px">
        <h3>Fast</h3>
        <p>Nuxt generates fully static sites with Vue.</p>
      </div>
      <div class="card">
        <img src="https://placehold.co/600x400" alt="Flexible" style="width:100%;border-radius:4px">
        <h3>Flexible</h3>
        <p>Full Vue ecosystem available for your project.</p>
      </div>
    </div>

    <h2>FAQ</h2>
    <div class="accordion">
      <div v-for="(item, i) in faq" :key="i" class="accordion-item" :class="{active: active===i}">
        <div class="accordion-header" @click="active = active===i ? null : i">{{ item.q }}</div>
        <div class="accordion-content">{{ item.a }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const active = ref(null)
const faq = [
  { q: 'What is Nuxt?', a: 'A Vue.js framework for server-side rendering and static site generation.' },
  { q: 'Does it support static export?', a: 'Yes, with nuxt generate it creates fully static sites.' }
]
</script>
