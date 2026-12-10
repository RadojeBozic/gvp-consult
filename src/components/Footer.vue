<script setup>
import { t } from '../locales/index.js'
import logo from '../assets/images/gvp_logo.png'
import { Mail, Phone } from '@lucide/vue'
</script>

<template>
  <footer class="bg-[#222222] text-white py-12">

        <div class="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

            <div>

            <img
                :src="logo"
                alt="GVP Consult"
                class="h-20 bg-white p-2 rounded mb-5"
            />

            <p class="text-gray-300 leading-relaxed">
                {{ t("Konsultantska podrška za bezbednost proizvoda, regulatornu usklađenost, DoC dokumentaciju, kozmetičke proizvode, ambalažu za hranu i laboratorije.") }}
            </p>

            </div>

            <div>

            <h3 class="font-semibold text-lg mb-4">
                {{ t("Brza navigacija") }}
            </h3>

            <ul class="space-y-3 text-gray-300">

                <li><a href="#home">{{ t("Početna") }}</a></li>
                <li><a href="#about">{{ t("O nama") }}</a></li>
                <li><a href="#services">{{ t("Usluge") }}</a></li>
                <li><a href="#blog">{{ t("Blog") }}</a></li>
                <li><a href="#events">{{ t("Događaji") }}</a></li>
                <li><a href="#news">{{ t("Vesti") }}</a></li>
                <li><a href="#contact">{{ t("Kontakt") }}</a></li>

            </ul>

            </div>

            <div>

            <h3 class="font-semibold text-lg mb-4">
                {{ t("Kontakt") }}
            </h3>

            <div class="space-y-4">

                <p class="flex items-center gap-3">
                <Mail class="w-5 h-5 text-orange-400" />
                gvpconsult24@gmail.com
                </p>

                <p class="flex items-center gap-3">
                <Phone class="w-5 h-5 text-orange-400" />
                +381 64 157 95 99
                </p>

                <a
                href="https://www.linkedin.com/in/gordana-vrastanovic-pavicevic-48698171/"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-3 hover:text-orange-400"
                >
                <span class="inline-flex items-center justify-center w-6 h-6 rounded bg-[#0A66C2] text-white text-sm font-bold">
                    in
                </span>
                {{ t("LinkedIn profil") }}
                </a>

            </div>

            </div>

        </div>

        <div
            class="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-gray-700 text-center text-gray-400"
        >
            {{ t("© 2026 GVP Consult · Gordana Vraštanović Pavićević · Sva prava zadržana") }}
            <p class="mt-2 text-sm">
                {{ t('Izrada sajta:') }} <a href="https://express-web.express/" class="text-gray-300 underline underline-offset-4 hover:text-orange-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400">Express Web</a>
            </p>
        </div>

        </footer>
</template>