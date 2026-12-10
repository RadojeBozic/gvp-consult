<script setup>
import GraphicText from '../../GraphicText.vue'
import coverImage from '../../../assets/images/news/2026-07-06-fcm-migration-content.jpg'
</script>

<template>
  <article class="bg-white rounded-xl shadow-lg overflow-hidden">

    <img
      :src="coverImage"
      alt="FCM: substance migration is not the same as substance content"
      class="w-full h-64 object-cover"
    />
<GraphicText name="fcm-migracija-i-sadrzaj" />

    <div class="p-8">

      <div class="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">
        <span>6 July 2026</span>
        <span>•</span>
        <span class="font-semibold text-orange-600">FCM / FOOD CONTACT MATERIALS</span>
      </div>

      <h3 class="text-3xl font-serif font-bold mb-6">FCM: substance migration is not the same as substance content</h3>

      <p class="text-gray-700 leading-8 mb-6">In practice, test reports and Declaration of Compliance (DoC) documentation often confuse a substance's content with its migration. These are different tests and provide different information.</p>

      <div class="grid md:grid-cols-2 gap-6 mb-8">

        <div class="bg-green-50 border-l-4 border-green-600 p-5 rounded">
          <h4 class="text-xl font-semibold mb-3">Substance content</h4>

          <p class="text-gray-700 leading-7">Content indicates the total amount of a particular substance present in a material or article. It is usually determined by breaking down or dissolving the base material and then isolating the substance being measured.</p>
        </div>

        <div class="bg-blue-50 border-l-4 border-blue-600 p-5 rounded">
          <h4 class="text-xl font-semibold mb-3">Substance migration</h4>

          <p class="text-gray-700 leading-7">Migration indicates whether a substance can pass from a material into a food simulant or the food itself under defined testing conditions. Testing is performed without destroying the base material.</p>
        </div>

      </div>

      <h4 class="text-xl font-semibold mb-4">What matters when assessing compliance?</h4>

      <ul class="list-disc ml-6 space-y-3 text-gray-700 mb-8 leading-7">
        <li>whether substance content or migration was tested,</li>
        <li>which analytical method was used,</li>
        <li>whether the method meets current regulatory requirements,</li>
        <li>whether appropriate simulants, testing times and temperatures were used,</li>
        <li>how to interpret the results correctly and incorporate them into the Declaration of Compliance (DoC).</li>
      </ul>

      <h4 class="text-xl font-semibold mb-4">GVP Consult expert commentary</h4>

      <div class="bg-orange-50 border-l-4 border-orange-500 p-6 rounded">

        <p class="text-gray-700 leading-8">A number in a laboratory report is not enough on its own. It is necessary to understand how the result was obtained, by which method, under what conditions and whether it is relevant to demonstrating product compliance.</p>

        <p class="text-gray-700 leading-8 mt-4">Requirements differ between regulations. Some set limits on the total content of a substance, while others prescribe migration limits. Misinterpreting these requirements can lead to an incorrect assessment of product compliance.</p>

      </div>

      <p class="text-gray-700 leading-8 mt-8">Understanding the difference between migration and content is fundamental to interpreting laboratory reports correctly, preparing sound DoC documentation and making reliable product compliance decisions.</p>

    </div>

  </article>
</template>