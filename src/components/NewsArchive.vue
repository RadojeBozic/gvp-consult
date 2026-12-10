<script setup>
import { t, isEnglish } from '../locales/index.js'
import { computed } from 'vue'
import { localizedNews, newsUrl } from './news/news.js'

const props = defineProps({
  showAll: Boolean,
})

const posts = computed(() => props.showAll ? localizedNews() : localizedNews().slice(0, 3))

function displayDate(date) {
  return date.split('-').reverse().join('.') + '.'
}
</script>

<template>
  <section id="news" class="bg-[#f8f5f1] py-14 sm:py-20">
    <div class="mx-auto max-w-7xl px-6">
      <div class="mb-12 text-center">
        <span class="text-sm uppercase tracking-widest text-orange-500">{{ t("Aktuelnosti") }}</span>
        <component :is="showAll ? 'h1' : 'h2'" class="mt-4 font-serif text-3xl font-bold sm:text-4xl">
          {{ showAll ? t("Sve vesti") : t("Stručne novosti i regulatorne informacije") }}
        </component>
      </div>

      <div class="section-divider"></div>

      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <article v-for="post in posts" :key="post.slug" class="card-hover flex flex-col overflow-hidden rounded-xl bg-white shadow">
          <img :src="post.image" :alt="isEnglish ? 'Original infographic in Serbian' : ''" class="h-56 w-full"
            :class="post.showFullImage ? 'object-contain' : 'object-cover'" loading="lazy" />

          <div class="flex flex-1 flex-col p-6">
            <div class="mb-3 flex flex-wrap gap-x-3 gap-y-1 text-sm">
              <time v-if="post.date" :datetime="post.date" class="text-gray-600">{{ post.dateLabel || displayDate(post.date) }}</time>
              <span class="font-semibold text-orange-700">{{ post.category }}</span>
            </div>
            <component :is="showAll ? 'h2' : 'h3'" class="mb-3 text-xl leading-snug font-semibold">
              {{ post.title }}
            </component>
            <p class="mb-5 leading-relaxed text-gray-700">{{ post.excerpt }}</p>
            <a :href="newsUrl(post.slug)" :aria-label="t('Pročitajte više: ') + post.title" class="mt-auto self-start font-semibold text-orange-700 hover:underline">
              {{ t("Pročitajte više") }} <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      </div>

      <div v-if="!showAll" class="mt-10 text-center">
        <a :href="isEnglish ? '/en/news/index.html' : '/vesti/index.html'" class="inline-block rounded-lg bg-orange-600 px-8 py-3 font-semibold text-white hover:bg-orange-700">
          {{ t("Sve vesti") }}
        </a>
      </div>
    </div>
  </section>
</template>
