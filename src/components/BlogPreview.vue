<script setup>
import { t, isEnglish } from '../locales/index.js'
import { posts } from './blog/posts.js'
defineProps({ showAll: Boolean })
</script>

<template>
  <section id="blog" class="pt-10 pb-16 bg-white">
    <div class="max-w-7xl mx-auto px-6">

      <div class="text-center mb-14">
        <span class="uppercase text-orange-500 text-sm tracking-widest">
          {{ t("Blog") }}
        </span>

        <component :is="showAll ? 'h1' : 'h2'" class="text-4xl font-serif font-bold mt-4 text-[#222222]">
          {{ t("Stručni tekstovi i edukacije") }}
        </component>

        <div class="section-divider"></div>

        <p class="text-gray-600 max-w-3xl mx-auto mt-5 leading-relaxed">
          {{ t("Aktuelne teme iz oblasti bezbednosti proizvoda, regulatorne usklađenosti, ambalaže za hranu, kozmetičkih proizvoda, laboratorijskih ispitivanja i zaštite potrošača.") }}
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article
          v-for="post in posts"
          :key="post.title"
          class="bg-[#f8f5f1] rounded-xl overflow-hidden shadow card-hover"
        >
          <div class="bg-white">
            <img
              :src="post.image"
              :alt="post.title"
              class="h-64 w-full object-cover"
            />
          </div>

          <div class="p-6">
            <span class="inline-block text-xs uppercase tracking-widest text-orange-500 font-semibold mb-3">
              {{ post.category }}
            </span>

            <h3 class="text-xl font-semibold text-[#222222] mb-3 leading-snug">
              {{ post.title }}
            </h3>

            <p class="text-gray-600 leading-relaxed mb-5">
              {{ post.excerpt }}
            </p>

            <a
              :href="isEnglish ? '/en' + post.link : post.link"
              :hreflang="isEnglish ? 'en' : 'sr'"
              class="font-semibold text-orange-600 hover:text-orange-700"
            >
              {{ t("Pročitajte više →") }}
            </a>
          </div>
        </article>
      </div>

      <div v-if="!showAll" class="text-center mt-12">
        <a
          :href="isEnglish ? '/en/blog/' : '#'"
          class="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg transition"
        >
          {{ t("Pogledajte sve tekstove") }}
        </a>
      </div>

    </div>
  </section>
</template>