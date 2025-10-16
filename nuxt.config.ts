// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    configPath: 'tailwind.config',
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  modules: ['@nuxt/ui', '@wgr-sa/nuxt-panzoom', 'dayjs-nuxt', '@vueuse/sound/nuxt'],

  sound: {
    sounds: {
      scan: true
    }
  },

  panzoom: {
    addControls: true, // Add PanzoomControls component 
  }
})