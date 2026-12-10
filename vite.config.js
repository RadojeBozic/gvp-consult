import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

const sectionPages = ['./vesti/', './dogadjaji/', './en/news/', './en/events/', './en/blog/'].flatMap((path) => {
  const directory = new URL(path, import.meta.url)
  return readdirSync(directory)
    .filter((name) => name.endsWith('.html'))
    .map((name) => fileURLToPath(new URL(name, directory)))
})

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
  ],
  build: {
    rolldownOptions: {
      input: [fileURLToPath(new URL('./index.html', import.meta.url)), fileURLToPath(new URL('./en/index.html', import.meta.url)), ...sectionPages],
    },
  },
})
