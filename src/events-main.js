import { createApp } from 'vue'
import './style.css'
import EventPage from './components/events/EventPage.vue'

const root = document.getElementById('app')
createApp(EventPage, { slug: root.dataset.slug }).mount(root)
