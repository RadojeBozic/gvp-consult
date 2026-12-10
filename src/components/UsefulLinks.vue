<script setup>
import { t } from '../locales/index.js'

const links = [
  { name: 'Ministarstvo zdravlja', href: 'https://www.zdravlje.gov.rs/' },
  { name: 'Institut za javno zdravlje Srbije „Batut“', href: 'https://www.batut.org.rs/' },
  { name: 'EU propisi za materijale u kontaktu sa hranom', href: 'https://food.ec.europa.eu/food-safety/chemical-safety/food-contact-materials/legislation_en' },
  { name: 'Direkcija za nacionalne referentne laboratorije', href: 'https://dnrl.minpolj.gov.rs/lat/index.html' },
]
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

      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        class="bg-white p-6 rounded-lg shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700"
      >
        {{ t(link.name) }}
      </a>

    </div>

  </div>

</section>
</template>
