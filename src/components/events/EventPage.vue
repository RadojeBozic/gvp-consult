<script setup>
import Events from '../Events.vue'
import { events, formatEventDate } from './events.js'

const props = defineProps({
  slug: String,
})

const event = events.find((item) => item.slug === props.slug)
</script>

<template>
  <div class="min-h-screen bg-[#f8f5f1] text-[#2f2f2f]">
    <nav aria-label="Navigacija događaja" class="border-b border-orange-100 bg-white">
      <div class="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-2 px-6 py-5 text-sm font-semibold text-orange-700">
        <a href="/#events" class="hover:underline">← Događaji na početnoj</a>
        <a v-if="event" href="/dogadjaji/index.html" class="hover:underline">Svi događaji</a>
      </div>
    </nav>

    <main>
      <div v-if="event" class="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <article class="overflow-hidden rounded-xl bg-white shadow-lg">
          <img :src="event.image" :alt="event.title" class="max-h-[32rem] w-full object-contain" />
          <div class="space-y-5 p-6 leading-8 text-gray-700 sm:p-8">
            <p v-if="event.date" class="text-sm text-gray-600">
              Datum održavanja: <time :datetime="event.date">{{ formatEventDate(event.date) }}</time>
            </p>
            <h1 class="font-serif text-2xl leading-tight font-bold text-[#222222] sm:text-4xl">{{ event.title }}</h1>
            <p>{{ event.text }}</p>
            <template v-if="event.agenda">
              <p>{{ event.agendaIntro }}</p>
              <ul class="list-disc space-y-2 pl-6">
                <li v-for="topic in event.agenda" :key="topic">{{ topic }}</li>
              </ul>
              <p>{{ event.conclusion }}</p>
            </template>
          </div>
        </article>
      </div>
      <Events v-else show-all />
    </main>
  </div>
</template>
