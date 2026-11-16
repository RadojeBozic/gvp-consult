<script setup>
import { defineAsyncComponent } from 'vue'
import NewsArchive from '../NewsArchive.vue'
import { news } from './news.js'

const props = defineProps({
  slug: String,
})

const post = news.find((item) => item.slug === props.slug)
const content = post ? defineAsyncComponent(post.loadContent) : null
</script>

<template>
  <div class="min-h-screen bg-[#f8f5f1] text-[#2f2f2f]">
    <nav aria-label="Navigacija vesti" class="border-b border-orange-100 bg-white">
      <div class="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-2 px-6 py-5 text-sm font-semibold text-orange-700">
        <a href="/#news" class="hover:underline">← Aktuelnosti na početnoj</a>
        <a v-if="post" href="/vesti/index.html" class="hover:underline">Sve vesti</a>
      </div>
    </nav>

    <main>
      <div v-if="content" class="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <h1 class="sr-only">{{ post.title }}</h1>
        <component :is="content" />
      </div>
      <NewsArchive v-else show-all />
    </main>
  </div>
</template>
