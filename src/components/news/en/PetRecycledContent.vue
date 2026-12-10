<script setup>
import coverImage from '../../../assets/images/news/2026-07-06-pet-recycled-content.jpg'
</script>


<template>

<article class="bg-white rounded-xl shadow-lg overflow-hidden">

    <!-- Fotografija -->

     <img
    :src="coverImage"
    alt="Euro sculpture outside the European Central Bank in Frankfurt"
    class="w-full h-64 object-cover"
  />

    <div class="p-8">

        <div class="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">

            <span>6 July 2026</span>

            <span>•</span>

            <span class="font-semibold text-orange-600">EU REGULATIONS</span>

        </div>

        <h3 class="text-3xl font-serif font-bold mb-6">Calculating recycled content in single-use PET bottles</h3>

        <p class="text-gray-700 leading-8 mb-6">The European Commission has published a methodology for calculating, verifying and reporting the content of chemically recycled plastic in single-use PET beverage bottles. The new decision aims to establish common rules for all European Union Member States, increase legal certainty and encourage investment in the plastics recycling sector.</p>

        <h4 class="text-xl font-semibold mb-4">Published documents</h4>

        <ol class="list-decimal ml-6 space-y-3 text-gray-700 mb-8">

            <li>Implementing Decision on the calculation, verification and reporting of data on recycled plastic content in single-use plastic beverage bottles</li>

            <li>Annexes to the Implementing Decision</li>

            <li>Staff Working Document</li>

        </ol>

        <h4 class="text-xl font-semibold mb-4">GVP Consult expert commentary</h4>

        <div class="bg-orange-50 border-l-4 border-orange-500 p-6 rounded">

            <p class="text-gray-700">The new methodology is an important step towards greater transparency in recycled plastics. Businesses manufacturing or placing PET packaging on the market should adapt their procedures and documentation in good time to meet the new regulatory requirements.</p>

        </div>

        <div class="mt-8">

            <a
                href="https://environment.ec.europa.eu/publications/implementing-decision-calculation-verification-and-reporting-data-recycled-plastic-content-single_en"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center text-orange-600 font-semibold hover:underline"
            >Official European Commission documentation →</a>

        </div>

    </div>

</article>

</template>