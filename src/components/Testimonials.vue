<script setup>
import { t } from '../locales/index.js'
</script>

<template>
<section class="py-20 bg-white">

  <div class="max-w-7xl mx-auto px-6">

    <div class="text-center mb-12">
      <span class="uppercase text-orange-500 tracking-widest text-sm">
        {{ t("Preporuke") }}
      </span>

      <h2 class="text-4xl font-serif font-bold mt-4">
        {{ t("Šta klijenti kažu o saradnji") }}
      </h2>

      <div class="section-divider"></div>
    </div>

    <div class="grid md:grid-cols-3 gap-8">

      <div class="bg-[#f8f5f1] p-8 rounded-lg shadow">
        <p class="italic text-gray-600">
          {{ t("\"Profesionalan pristup i jasne smernice tokom celog procesa.\"") }}
        </p>
        <p class="mt-4 font-semibold">
          {{ t("Proizvođač ambalaže") }}
        </p>
      </div>

      <div class="bg-[#f8f5f1] p-8 rounded-lg shadow">
        <p class="italic text-gray-600">
          {{ t("\"Velika pomoć pri usklađivanju dokumentacije.\"") }}
        </p>
        <p class="mt-4 font-semibold">
          {{ t("Laboratorija") }}
        </p>
      </div>

      <div class="bg-[#f8f5f1] p-8 rounded-lg shadow">
        <p class="italic text-gray-600">
          {{ t("\"Konkretni saveti i brzo rešavanje problema.\"") }}
        </p>
        <p class="mt-4 font-semibold">
          {{ t("Distributer kozmetike") }}
        </p>
      </div>

    </div>

  </div>

</section>
</template>