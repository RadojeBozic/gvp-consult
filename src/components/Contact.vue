<script setup>
import { t } from '../locales/index.js'
</script>

<template>
  <section id="contact" class="py-20 bg-[#f8f5f1]">
    <div class="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
      <div>
        <span class="uppercase text-orange-500 text-sm tracking-widest">
          {{ t("Kontakt") }}
        </span>

        <h2 class="text-4xl font-serif font-bold mt-4 mb-6 text-[#222222]">
          {{ t("Zakažite konsultacije") }}
        </h2>

        <p class="text-gray-700 leading-relaxed mb-8">
          {{ t("Za dodatne informacije, saradnju ili zakazivanje konsultacija, možete nas kontaktirati putem forme ili dostupnih kontakt podataka.") }}
        </p>

        <div class="space-y-4 text-gray-700">
          <p><strong>{{ t("Email:") }}</strong> gvpconsult24@gmail.com</p>
          <p><strong>{{ t("Telefon:") }}</strong> +381 64 157 95 99</p>
          <p><strong>{{ t("Lokacija:") }}</strong> {{ t("Srbija") }}</p>
        </div>
      </div>

      <form class="bg-white p-8 rounded-lg shadow space-y-5">
        <input class="w-full border p-3 rounded" type="text" :placeholder="t('Ime i prezime')" :aria-label="t('Ime i prezime')" />
        <input class="w-full border p-3 rounded" type="email" :placeholder="t('Email adresa')" :aria-label="t('Email adresa')" />
        <input class="w-full border p-3 rounded" type="text" :placeholder="t('Naslov poruke')" :aria-label="t('Naslov poruke')" />
        <textarea class="w-full border p-3 rounded h-36" :placeholder="t('Vaša poruka')" :aria-label="t('Vaša poruka')"></textarea>

        <button class="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded">
          {{ t("Pošaljite poruku") }}
        </button>
      </form>
    </div>
  </section>
</template>