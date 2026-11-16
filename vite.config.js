import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

const newsDirectory = new URL('./vesti/', import.meta.url)
const newsPages = readdirSync(newsDirectory)
  .filter((name) => name.endsWith('.html'))
  .map((name) => fileURLToPath(new URL(name, newsDirectory)))

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
  ],
  build: {
    rolldownOptions: {
      input: [fileURLToPath(new URL('./index.html', import.meta.url)), ...newsPages],
    },
  },
})
