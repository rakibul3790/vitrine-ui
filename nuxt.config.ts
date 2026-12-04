import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';

// Static single-page app: every component is client-side (WebGL, canvas,
// pointer events), so there is nothing to server-render. `npm run build`
// writes a plain static site to .output/public.
export default defineNuxtConfig({
  ssr: false,

  modules: [
    '@nuxt/icon',
    '@nuxtjs/color-mode',
    '@vueuse/nuxt',
    'motion-v/nuxt',
    ['shadcn-nuxt', { prefix: '', componentDir: './app/components/ui' }],
  ],

  // Demos (Demo*.vue) and the site's own components are used by name.
  components: [
    { path: '~/components/content', pathPrefix: false },
    { path: '~/components/site', pathPrefix: false },
  ],

  icon: {
    provider: 'iconify',
    clientBundle: { scan: true, sizeLimitKb: 1024 },
  },

  // Every visit opens in dark mode. A switch to light is kept only for the
  // current tab (session storage), so the next visit starts dark again.
  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    classSuffix: '',
    storage: 'sessionStorage',
  },

  // main.css imports site.css, so Tailwind sees the showroom's tokens too.
  css: ['~/assets/css/main.css'],

  alias: {
    '@registry': fileURLToPath(new URL('./registry', import.meta.url)),
  },

  vite: {
    plugins: [tailwindcss()],
    build: { sourcemap: false, chunkSizeWarningLimit: 2000 },
    optimizeDeps: {
      // Vite 8's dependency scanner parses the demos' `<script lang="ts">`
      // as plain JS and fails, so skip the scan and pre-bundle a known list.
      entries: [],
      include: [
        'three/examples/jsm/postprocessing/EffectComposer.js',
        'three/examples/jsm/postprocessing/RenderPass.js',
        'three/examples/jsm/postprocessing/UnrealBloomPass.js',
        'three/examples/jsm/controls/OrbitControls.js',
        'matter-js',
        'opentype.js',
        'postprocessing',
        'gl-matrix',
        'tweakpane',
        '@tweakpane/plugin-essentials',
        '@tanstack/vue-table',
        'class-variance-authority',
        'vue-sonner',
        'clsx',
        'reka-ui',
        'shiki/bundle/web',
        'tailwind-merge',
        'three',
        'v-tweakpane',
        'ogl',
        'motion-v',
        '@vueuse/core',
        '@paper-design/shaders',
      ],
    },
  },

  // Each deploy gets its own asset folder. Some lazy chunks keep the same
  // file name between builds while their content changes; with Vercel's
  // year-long immutable cache a browser could then load an old chunk that
  // pulls in an old stylesheet and breaks the layout. A fresh folder per
  // build means a new deploy never reuses a cached file.
  app: {
    buildAssetsDir: `/_nuxt/${(process.env.VERCEL_GIT_COMMIT_SHA || Date.now().toString(36)).slice(0, 8)}/`,
    head: {
      title: 'Vitrine — a cabinet of moving interfaces',
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Vitrine: a personal cabinet of animated Vue components, catalogued by number.',
        },
        { name: 'theme-color', content: '#151412' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },

  devtools: { enabled: false },
  compatibilityDate: '2025-07-18',
});
