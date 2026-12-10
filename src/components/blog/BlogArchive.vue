<script setup>
import BlogPreview from '../BlogPreview.vue'
import LanguageSwitch from '../LanguageSwitch.vue'
</script>
<template>
  <div class="min-h-screen bg-[#f8f5f1] text-[#2f2f2f]">
    <nav aria-label="Blog navigation" class="border-b border-orange-100 bg-white">
      <div class="mx-auto flex max-w-7xl flex-wrap items-center gap-6 px-6 py-5 font-semibold text-orange-700">
        <a href="/en/#blog" class="hover:underline">← Blog on the homepage</a>
        <LanguageSwitch sr="/#blog" en="/en/blog/" />
      </div>
    </nav>
    <main><BlogPreview show-all /></main>
  </div>
</template>
