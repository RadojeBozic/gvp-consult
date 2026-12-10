<script setup>
import { t } from '../locales/index.js'
import LanguageSwitch from './LanguageSwitch.vue'
import { ref } from 'vue'
import logo from '../assets/images/gvp_logo.png'

const isOpen = ref(false)

const closeMenu = () => {
  isOpen.value = false
}
</script>

<template>
  <header class="bg-white shadow-sm sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <a href="#home" class="flex items-center gap-3" @click="closeMenu">
        <img :src="logo" :alt="t('GVP Consult logo')" class="h-14 w-auto" />
      </a>

      <nav class="hidden lg:flex gap-8 text-sm uppercase tracking-wide">
        <a href="#home" class="nav-link">{{ t("Početna") }}</a>
        <a href="#about" class="nav-link">{{ t("O nama") }}</a>
        <a href="#services" class="nav-link">{{ t("Usluge") }}</a>
        <a href="#blog" class="nav-link">{{ t("Blog") }}</a>
        <a href="#events" class="nav-link">{{ t("Događaji") }}</a>
        <a href="#news" class="nav-link">{{ t("Vesti") }}</a>
        <a href="#faq" class="nav-link">{{ t("FAQ") }}</a>
        <a href="#contact" class="nav-link">{{ t("Kontakt") }}</a>
      </nav>

      <div class="hidden lg:flex items-center gap-4">
        <a
          href="https://www.linkedin.com/in/gordana-vrastanovic-pavicevic-48698171/"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:opacity-80"
          :aria-label="t('LinkedIn profil')"
        >
          <span class="inline-flex items-center justify-center w-8 h-8 rounded bg-[#0A66C2] text-white font-bold">
            in
          </span>
        </a>

        <a
          href="#contact"
          class="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded"
        >
          {{ t("Zakažite konsultacije") }}
        </a>
      </div>

      <LanguageSwitch preserve-hash class="ml-auto mr-3 shrink-0 lg:ml-3 lg:mr-0" />

      <button
        type="button"
        class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-gray-300 text-gray-700"
        @click="isOpen = !isOpen"
        :aria-expanded="isOpen" aria-controls="mobile-menu"
        :aria-label="t('Otvori navigaciju')"
      >
        <span v-if="!isOpen" class="text-2xl leading-none">☰</span>
        <span v-else class="text-2xl leading-none">×</span>
      </button>
    </div>

    <div
      v-if="isOpen"
      id="mobile-menu"
      class="lg:hidden bg-white border-t border-gray-200 shadow-md"
    >
      <nav class="px-6 py-5 flex flex-col gap-4 text-sm uppercase tracking-wide">
        <a href="#home" class="hover:text-orange-500" @click="closeMenu">{{ t("Početna") }}</a>
        <a href="#about" class="hover:text-orange-500" @click="closeMenu">{{ t("O nama") }}</a>
        <a href="#services" class="hover:text-orange-500" @click="closeMenu">{{ t("Usluge") }}</a>
        <a href="#blog" class="hover:text-orange-500" @click="closeMenu">{{ t("Blog") }}</a>
        <a href="#events" class="hover:text-orange-500" @click="closeMenu">{{ t("Događaji") }}</a>
        <a href="#news" class="hover:text-orange-500" @click="closeMenu">{{ t("Vesti") }}</a>
        <a href="#faq" class="hover:text-orange-500" @click="closeMenu">{{ t("FAQ") }}</a>
        <a href="#contact" @click="closeMenu">{{ t("Kontakt") }}</a>

        <div class="pt-4 border-t border-gray-200 flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/gordana-vrastanovic-pavicevic-48698171/"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:opacity-80"
            :aria-label="t('LinkedIn profil')"
          >
            <span class="inline-flex items-center justify-center w-8 h-8 rounded bg-[#0A66C2] text-white font-bold">
              in
            </span>
          </a>

          <a
            href="#contact"
            class="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded"
            @click="closeMenu"
          >
            {{ t("Zakažite konsultacije") }}
          </a>
        </div>
      </nav>
    </div>
  </header>
</template>