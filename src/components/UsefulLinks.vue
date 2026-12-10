<script setup>
import { t } from '../locales/index.js'
</script>

<template>
<section class="py-20 bg-[#f8f5f1]">

  <div class="max-w-7xl mx-auto px-6">

    <div class="text-center mb-12">
      <span class="uppercase text-orange-500 tracking-widest text-sm">
        {{ t("Korisni linkovi") }}
      </span>

      <h2 class="text-4xl font-serif font-bold mt-4">
        {{ t("Relevantne institucije") }}
      </h2>

      <div class="section-divider"></div>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

      <a href="#" class="bg-white p-6 rounded-lg shadow hover:shadow-lg">
        {{ t("Ministarstvo zdravlja") }}
      </a>

      <a href="#" class="bg-white p-6 rounded-lg shadow hover:shadow-lg">
        {{ t("Institut za javno zdravlje") }}
      </a>

      <a href="#" class="bg-white p-6 rounded-lg shadow hover:shadow-lg">
        {{ t("Evropska regulativa") }}
      </a>

      <a href="#" class="bg-white p-6 rounded-lg shadow hover:shadow-lg">
        {{ t("Nacionalne laboratorije") }}
      </a>

    </div>

  </div>

</section>
</template>