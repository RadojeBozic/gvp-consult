<script setup>
import coverImage from '../../assets/images/news/koliko_vazi.jpg'
</script>

<template>
  <article class="overflow-hidden rounded-xl bg-white shadow-lg">
    <img :src="coverImage" alt="" class="max-h-[32rem] w-full object-contain" />

    <div class="space-y-5 p-6 leading-8 text-gray-700 sm:p-8">
      <div class="flex flex-wrap gap-x-3 gap-y-1 text-sm text-gray-600">
        <time datetime="2026-09">Septembar 2026</time>
        <span class="font-semibold text-orange-700">Ambalaža / Laboratorijska ispitivanja</span>
      </div>
      <h2 class="font-serif text-2xl leading-tight font-bold text-[#2f2f2f] sm:text-3xl">Koliko dugo „važi“ izveštaj o laboratorijskom ispitivanju ambalaže?</h2>
      <p class="text-sm text-gray-600">Gordana Vraštanović Pavićević</p>
      <p>Jedno od čestih pitanja klijenata sa kojima sarađujem je:</p>
      <p><strong>Da li postoji zakonski rok za ponovno laboratorijsko ispitivanje ambalaže?</strong></p>
      <p><strong>Može li kupac da zahteva da izveštaj o ispitivanju ne bude stariji od 6 meseci ili godinu dana?</strong></p>
      <p>Važno je napraviti razliku između <strong>zakonskog zahteva</strong> i <strong>komercijalnog zahteva kupca</strong>.</p>
      <p>Propisima nije utvrđen opšti rok nakon kojeg izveštaj o laboratorijskom ispitivanju ambalaže automatski „zastareva“.</p>
      <p>Ako proizvođač:</p>
      <ul class="list-disc space-y-2 pl-6">
        <li>nije promenio sastav ili sirovine/materijale;</li>
        <li>nije promenio dobavljače na način koji može uticati na usaglašenost;</li>
        <li>nije promenio proizvodni proces ili uslove proizvodnje koji mogu uticati na bezbednost proizvoda;</li>
        <li>raspolaže odgovarajućom dokumentacijom i sledljivošću;</li>
        <li>i u međuvremenu nije došlo do izmene relevantnih propisa ili zahteva koji utiču na ocenu usaglašenosti,</li>
      </ul>
      <p><strong>sama starost izveštaja nije razlog za automatsko ponovno laboratorijsko ispitivanje.</strong></p>
      <p>Kod plastičnih materijala i predmeta namenjenih za kontakt sa hranom nema preciznih zahteva koliko važe Deklaracija o usaglašenosti (DoC) i laboratorijska ispitivanja, ali primenjiv princip nalazimo i u <strong>preambuli 46 Uredbe (EU) br. 10/2011</strong>, koja govori o potrebi periodične provere usaglašenosti i ukazuje na okvir od pet godina kada nisu nastupile značajne promene.</p>
      <p><strong>Potreba za ponovnim ispitivanjem treba da bude rezultat procene promena i rizika, a ne samo datuma na izveštaju.</strong></p>
      <h3 class="mt-8 text-xl font-semibold">A šta ako kupac traži „izveštaj ne stariji od godinu dana“?</h3>
      <p>Kupac, korisnik ambalaže, sistem kvaliteta ili auditor mogu postaviti dodatne zahteve, ali i precizirati <strong>na čemu se takav zahtev zasniva</strong>.</p>
      <p>Proizvođač može dokumentovati da nije bilo promena koje bi mogle uticati na usaglašenost i povezati tu izjavu sa postojećom tehničkom dokumentacijom i rezultatima prethodnih ispitivanja.</p>
      <p>Ovo je posebno značajno prilikom formiranja i ažuriranja <strong>Deklaracije o usaglašenosti – Declaration of Compliance (DoC)</strong>, koja mora biti zasnovana na odgovarajućoj pratećoj dokumentaciji i dokazima o usaglašenosti.</p>
      <p><strong>Zato, kada dobijete zahtev za laboratorijsko ispitivanje ambalaže u unapred određenom vremenskom intervalu, postavite jednostavno pitanje:</strong></p>
      <p><strong>Koji je regulatorni, ugovorni ili na proceni rizika zasnovan razlog za zahtevanu frekvenciju ispitivanja?</strong></p>
      <p>Laboratorijsko ispitivanje treba da bude <strong>alat za dokazivanje bezbednosti i usaglašenosti</strong>, a ne automatski trošak koji nastaje samo zato što je prošlo 6 ili 12 meseci.</p>
    </div>
  </article>
</template>
