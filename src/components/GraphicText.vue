<script setup>
import graphics from '../content/graphics.en.json'
defineProps({ name: { type: String, required: true } })
</script>
<template>
  <section v-if="graphics[name]" class="graphic-translation m-6 rounded-xl border border-orange-200 bg-orange-50 p-5 text-base leading-8 sm:m-8" aria-label="English text from the graphic">
    <h2 class="mb-4 text-xl font-semibold">English text from the graphic</h2>
    <p v-for="paragraph in graphics[name]" :key="paragraph" class="mb-3 last:mb-0">{{ paragraph }}</p>
  </section>
</template>
