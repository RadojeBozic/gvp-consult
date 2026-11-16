import { createApp } from 'vue'
import './style.css'
import NewsPage from './components/news/NewsPage.vue'

const root = document.getElementById('app')
createApp(NewsPage, { slug: root.dataset.slug }).mount(root)
