import { isEnglish } from '../../locales/index.js'
import { CalendarDays, GraduationCap, Users } from '@lucide/vue'

import bezbednost from '../../assets/images/bezbednost.jpg'
import kozmetika from '../../assets/images/cosmetics.jpg'
import seminar from '../../assets/images/seminar.jpg'
import ambipak from '../../assets/images/ambipak_vebinar.jpg'

export const events = [
  {
    slug: 'ambipak-vebinar',
    icon: CalendarDays,
    image: ambipak,
    contain: true,
    date: '2026-11-18',
    title: 'Ambipak vebinar — Ambalaža između održivosti i bezbednosti: PPWR u EU i novi Pravilnik u Srbiji',
    text: 'PPWR u praksi — konkretne situacije i njihova rešenja, uz odgovore na pitanja i nedoumice učesnika.',
    agendaIntro: 'Vebinar „Ambalaža između održivosti i bezbednosti: PPWR u EU i novi Pravilnik u Srbiji“ obuhvata:',
    agenda: [
      'Razgovore o konkretnim situacijama iz prakse u vezi sa PPWR zahtevima sa kojima se domaće kompanije susreću prilikom izvoza u EU.',
      'Objašnjenja i smernice za prilagođavanje dizajna ambalaže zahtevima reciklabilnosti i pripremu za nove zahteve u vezi sa recikliranom plastikom.',
      'Tumačenje novog pravilnika Republike Srbije u kontekstu povezanosti bezbednosti ambalaže, održivosti, reciklabilnosti i usklađenosti sa regulativom EU.',
    ],
    conclusion: 'Tri stručnjakinje iz svojih oblasti predstaviće najnovije regulatorne zahteve, razjasniti nedoumice i odgovarati na pitanja učesnika.',
  },
  {
    icon: GraduationCap,
    image: bezbednost,
    contain: true,
    slug: 'bezbednost-predmeta-opste-upotrebe',
    title: 'Bezbednost predmeta opšte upotrebe',
    text: 'Edukativni sadržaji o pravilnom razumevanju hemije, bezbednosti proizvoda i odgovornom informisanju potrošača.'
  },
  {
    icon: CalendarDays,
    image: kozmetika,
    slug: 'kozmetika-suplementi-i-online-prodaja',
    title: 'Kozmetika, suplementi i online prodaja',
    text: 'Stručna upozorenja i edukacije o reklamiranju proizvoda, dokumentaciji i rizicima kupovine putem društvenih mreža.'
  },
  {
    icon: Users,
    image: seminar,
    slug: 'seminari-i-strucna-savetovanja',
    title: 'Seminari i stručna savetovanja',
    text: 'Učešće na stručnim seminarima iz oblasti ambalaže, kozmetike, deterdženata, obeležavanja i regulatorne usklađenosti.'
  },
]

export function eventUrl(slug) {
  return isEnglish ? `/en/events/${slug}.html` : `/dogadjaji/${slug}.html`
}

export function formatEventDate(date) {
  return date.split('-').reverse().join('.') + '.'
}
