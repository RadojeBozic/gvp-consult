<script setup>
import { t, isEnglish } from '../locales/index.js'
import { computed } from 'vue'
import { events, eventUrl, formatEventDate } from './events/events.js'

const props = defineProps({
  showAll: Boolean,
})

const visibleEvents = computed(() => props.showAll ? events : events.slice(0, 3))
</script>

<template>
  <section id="events" class="pt-12 pb-16 bg-white">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center mb-12">
        <span class="uppercase text-orange-500 tracking-widest text-sm">
          {{ t("Događaji i edukacije") }}
        </span>

        <component :is="showAll ? 'h1' : 'h2'" class="mt-4 font-serif text-3xl font-bold text-[#222222] sm:text-4xl">
          {{ showAll ? t("Svi događaji") : t("Seminari, konferencije i stručna savetovanja") }}
        </component>

        <div class="section-divider"></div>

        <p class="text-gray-600 max-w-3xl mx-auto mt-5 leading-relaxed">
          {{ t("GVP Consult prati aktuelne regulatorne teme i učestvuje u stručnim edukacijama, seminarima i savetovanjima namenjenim proizvođačima, distributerima, laboratorijama i potrošačima.") }}
        </p>
      </div>

      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="event in visibleEvents"
          :key="event.slug"
          class="card-hover flex flex-col overflow-hidden rounded-xl bg-[#f8f5f1] shadow"
        >
          <div class="relative">
            <img
              :src="event.image"
              :alt="t(event.title)"
              :class="[
                event.contain
                  ? 'h-56 w-full object-contain bg-[#eef4df] p-3'
                  : 'h-56 w-full object-cover'
              ]"
            />

            <div
              class="absolute -bottom-7 left-7 w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center"
            >
              <component
                :is="event.icon"
                class="w-7 h-7 text-orange-500"
              />
            </div>
          </div>

          <div class="flex flex-1 flex-col p-7 pt-10">
            <p v-if="event.date" class="mb-2 text-sm text-gray-600">
              {{ t("Datum održavanja:") }} <time :datetime="event.date">{{ formatEventDate(event.date) }}</time>
            </p>
            <component :is="showAll ? 'h2' : 'h3'" class="mb-3 text-xl font-semibold text-[#222222]">
              {{ t(event.title) }}
            </component>

            <p class="mb-5 text-gray-600 leading-relaxed">
              {{ t(event.text) }}
            </p>
            <a :href="eventUrl(event.slug)" hreflang="sr" :aria-label="t('Pročitajte više: ') + t(event.title) + (isEnglish ? ' (in Serbian)' : '')" class="mt-auto self-start font-semibold text-orange-700 hover:underline">
              {{ t("Pročitajte više") }}<span v-if="isEnglish"> (in Serbian)</span> <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      </div>

      <div v-if="!showAll" class="mt-10 text-center">
        <a href="/dogadjaji/index.html" hreflang="sr" class="inline-block rounded-lg bg-orange-600 px-8 py-3 font-semibold text-white hover:bg-orange-700">
          {{ t("Svi događaji") }}<span v-if="isEnglish"> (in Serbian)</span>
        </a>
      </div>
    </div>
  </section>
</template>