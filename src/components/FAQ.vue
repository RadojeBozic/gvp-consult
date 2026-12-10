<script setup>
import { t } from '../locales/index.js'
</script>

<template>
<section id="faq" class="py-20 bg-white">

  <div class="max-w-5xl mx-auto px-6">

    <div class="text-center mb-12">
      <span class="uppercase text-orange-500 tracking-widest text-sm">
        {{ t("FAQ") }}
      </span>

      <h2 class="text-4xl font-serif font-bold mt-4">
        {{ t("Često postavljana pitanja") }}
      </h2>

      <div class="section-divider"></div>
    </div>

    <div class="space-y-6">

      <div class="border-b pb-4">
        <h3 class="font-semibold mb-2">
          {{ t("Da li pružate konsultacije za uvoznike?") }}
        </h3>
        <p class="text-gray-600">
          {{ t("Da, podrška obuhvata proizvođače, uvoznike i distributere.") }}
        </p>
      </div>

      <div class="border-b pb-4">
        <h3 class="font-semibold mb-2">
          {{ t("Da li sarađujete sa laboratorijama?") }}
        </h3>
        <p class="text-gray-600">
          {{ t("Da, kroz savetovanje i stručnu podršku u vezi sa analizama.") }}
        </p>
      </div>

      <div class="border-b pb-4">
        <h3 class="font-semibold mb-2">
          {{ t("Da li radite online konsultacije?") }}
        </h3>
        <p class="text-gray-600">
          {{ t("Da, konsultacije su moguće online i uživo.") }}
        </p>
      </div>

    </div>

  </div>

</section>
</template>