<script setup>
import { computed, reactive, ref } from 'vue'
import { t } from '../locales/index.js'

const hasAttempted = ref(false)
const fields = reactive({ name: '', email: '', subject: '', message: '' })
const mailtoUrl = computed(() => {
  const body = `${t('Ime i prezime')}: ${fields.name}\r\n${t('Email adresa')}: ${fields.email}\r\n\r\n${fields.message.replace(/\r?\n/g, '\r\n')}`
  return `mailto:gvpconsult24@gmail.com?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(body)}`
})

function validateField(event) {
  const field = event.target
  field.setCustomValidity('')
  if (!field.value.trim()) field.setCustomValidity(t('Popunite ovo polje.'))
  else if (field.type === 'email' && field.validity.typeMismatch) {
    field.setCustomValidity(t('Unesite ispravnu e-mail adresu.'))
  }
}

function openEmailApp(event) {
  const form = event.currentTarget
  for (const field of form.querySelectorAll('input, textarea')) validateField({ target: field })
  if (!form.reportValidity()) return
  hasAttempted.value = true
  // A mailto URI prepares a message in the visitor's email app; it does not send it.
  window.location.href = mailtoUrl.value
}

function clearForm(event) {
  Object.assign(fields, { name: '', email: '', subject: '', message: '' })
  hasAttempted.value = false
  const form = event.currentTarget
  for (const field of form.querySelectorAll('input, textarea')) field.setCustomValidity('')
  form.querySelector('input').focus()
}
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
          <p><strong>{{ t("Email:") }}</strong> <a href="mailto:gvpconsult24@gmail.com" class="underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-orange-700">gvpconsult24@gmail.com</a></p>
          <p><strong>{{ t("Telefon:") }}</strong> <a href="tel:+381641579599" class="underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-orange-700">+381 64 157 95 99</a></p>
          <p><strong>{{ t("Lokacija:") }}</strong> {{ t("Srbija") }}</p>
        </div>
      </div>

      <form :action="mailtoUrl" @submit.prevent="openEmailApp" @reset.prevent="clearForm" novalidate class="bg-white p-8 rounded-lg shadow space-y-5">
        <input class="w-full border p-3 rounded" v-model="fields.name" name="name" autocomplete="name" required @input="validateField" type="text" :placeholder="t('Ime i prezime')" :aria-label="t('Ime i prezime')" />
        <input class="w-full border p-3 rounded" v-model="fields.email" name="email" autocomplete="email" required @input="validateField" type="email" :placeholder="t('Email adresa')" :aria-label="t('Email adresa')" />
        <input class="w-full border p-3 rounded" v-model="fields.subject" name="subject" required @input="validateField" type="text" :placeholder="t('Naslov poruke')" :aria-label="t('Naslov poruke')" />
        <textarea v-model="fields.message" name="message" required @input="validateField" class="w-full border p-3 rounded h-36" :placeholder="t('Vaša poruka')" :aria-label="t('Vaša poruka')"></textarea>

        <div class="flex flex-wrap gap-3">
          <button type="submit" aria-describedby="contact-mailto-help" class="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">
            {{ hasAttempted ? t('Otvori ponovo') : t('Otvori u aplikaciji za e-poštu') }}
          </button>
          <button v-if="hasAttempted" type="reset" class="border border-gray-400 px-7 py-3 rounded hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">
            {{ t('Obriši unos') }}
          </button>
        </div>
        <p id="contact-mailto-help" role="status" aria-live="polite" aria-atomic="true" class="text-sm leading-relaxed text-gray-600">
          {{ hasAttempted
            ? t('Pokušali smo da otvorimo pripremljenu poruku. Šaljete je iz svoje aplikacije za e-poštu; sajt ne može da potvrdi otvaranje ni slanje. Ako se aplikacija nije otvorila, pokušajte ponovo ili kopirajte našu e-mail adresu.')
            : t('Poruku šaljete iz svoje aplikacije za e-poštu. Unos se ne briše nakon pokušaja otvaranja.') }}
        </p>
      </form>
    </div>
  </section>
</template>