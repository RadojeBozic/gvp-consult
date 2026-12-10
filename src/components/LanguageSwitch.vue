<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { isEnglish } from '../locales/index.js'
const props = defineProps({ sr: { type: String, default: '/' }, en: { type: String, default: '/en/' }, preserveHash: Boolean })
const hash = ref('')
const syncHash = () => { hash.value = window.location.hash }
onMounted(() => { syncHash(); window.addEventListener('hashchange', syncHash) })
onUnmounted(() => window.removeEventListener('hashchange', syncHash))
const suffix = () => props.preserveHash ? hash.value : ''
</script>
<template>
  <nav :aria-label="isEnglish ? 'Language selection' : 'Izbor jezika'" class="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap">
    <a :href="sr + suffix()" lang="sr" hreflang="sr" :aria-current="!isEnglish ? 'page' : undefined" aria-label="Srpski" class="rounded px-2 py-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-orange-600" :class="!isEnglish ? 'underline text-orange-700' : ''">SR</a>
    <span aria-hidden="true">/</span>
    <a :href="en + suffix()" lang="en" hreflang="en" :aria-current="isEnglish ? 'page' : undefined" aria-label="English" class="rounded px-2 py-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-orange-600" :class="isEnglish ? 'underline text-orange-700' : ''">EN</a>
  </nav>
</template>
