<script setup>
import { t, isEnglish } from '../../locales/index.js'
import LanguageSwitch from '../LanguageSwitch.vue'
import GraphicText from '../GraphicText.vue'
import Events from '../Events.vue'
import { events, formatEventDate } from './events.js'

const props = defineProps({
  slug: String,
})

const event = events.find((item) => item.slug === props.slug)
</script>

<template>
  <div class="min-h-screen bg-[#f8f5f1] text-[#2f2f2f]">
    <nav :aria-label="t('Navigacija događaja')" class="border-b border-orange-100 bg-white">
      <div class="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-2 px-6 py-5 text-sm font-semibold text-orange-700">
        <a :href="isEnglish ? '/en/#events' : '/#events'" class="hover:underline">{{ t('← Događaji na početnoj') }}</a>
        <a v-if="event" :href="isEnglish ? '/en/events/index.html' : '/dogadjaji/index.html'" class="hover:underline">{{ t('Svi događaji') }}</a>
        <LanguageSwitch :sr="event ? `/dogadjaji/${event.slug}.html` : '/dogadjaji/index.html'" :en="event ? `/en/events/${event.slug}.html` : '/en/events/index.html'" />
      </div>
    </nav>

    <main>
      <div v-if="event" class="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <article class="overflow-hidden rounded-xl bg-white shadow-lg">
          <img :src="event.image" :alt="t(event.title)" class="max-h-[32rem] w-full object-contain" />
          <GraphicText v-if="isEnglish" :name="event.slug" />
          <div class="space-y-5 p-6 leading-8 text-gray-700 sm:p-8">
            <p v-if="event.date" class="text-sm text-gray-600">
              {{ t('Datum održavanja:') }} <time :datetime="event.date">{{ formatEventDate(event.date) }}</time>
            </p>
            <h1 class="font-serif text-2xl leading-tight font-bold text-[#222222] sm:text-4xl">{{ t(event.title) }}</h1>
            <p>{{ t(event.text) }}</p>
            <template v-if="event.agenda">
              <p>{{ t(event.agendaIntro) }}</p>
              <ul class="list-disc space-y-2 pl-6">
                <li v-for="topic in event.agenda" :key="topic">{{ t(topic) }}</li>
              </ul>
              <p>{{ t(event.conclusion) }}</p>
            </template>
            <p v-if="isEnglish && ['ambipak-vebinar', 'seminari-i-strucna-savetovanja'].includes(event.slug)"><a href="https://www.ambipak.rs/" hreflang="sr" target="_blank" rel="noopener noreferrer" class="font-semibold text-orange-700 underline">Original organiser information (in Serbian)</a></p>
          </div>
        </article>
      </div>
      <Events v-else show-all />
    </main>
  </div>
</template>
