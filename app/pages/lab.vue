<script setup lang="ts">
  // Temporary page: variations of option C (a fluid you stir with the cursor),
  // each under the real headline so they can be judged in place. Remove once
  // one is chosen for the hero.
  import LiquidEther from '@registry/new-york/liquid-ether/LiquidEther.vue';
  import SplashCursor from '@registry/new-york/splash-cursor/SplashCursor.vue';
  import Ferrofluid from '@registry/new-york/ferrofluid/Ferrofluid.vue';

  useHead({ title: 'Hero backgrounds · Vitrine', meta: [{ name: 'robots', content: 'noindex' }] });

  const { find } = useCatalog();
  const colorMode = useColorMode();
  const light = computed(() => colorMode.value === 'light');

  const options = computed(() => {
    const L = light.value;
    return [
      {
        key: 'C',
        title: 'Liquid Ether · Cobalt',
        note: 'The one you picked: a cobalt fluid that drifts on its own and follows the cursor.',
        slug: 'liquid-ether',
        is: LiquidEther,
        props: {
          colors: L ? ['#2b36e8', '#7c84ff', '#c7cbff'] : ['#4b56ff', '#8f98ff', '#ece8e0'],
          lightMode: L,
          autoDemo: true,
          autoSpeed: 0.45,
          autoIntensity: 2,
        },
      },
      {
        key: 'C1',
        title: 'Ink Wash',
        note: 'Pure ink, no colour: long, soft trails like ink spreading in water. The most understated.',
        slug: 'liquid-ether',
        is: LiquidEther,
        props: {
          colors: L ? ['#1d1b17', '#4a463f', '#9a958a'] : ['#ece8e0', '#b8b2a6', '#6f6a60'],
          lightMode: L,
          persistence: 0.9,
          cursorSize: 140,
          mouseForce: 16,
          autoDemo: true,
          autoSpeed: 0.35,
          autoIntensity: 1.8,
        },
      },
      {
        key: 'C2',
        title: 'Ink & Ember',
        note: 'Cobalt meeting a warm amber, so the swirls glow where the two colours mix.',
        slug: 'liquid-ether',
        is: LiquidEther,
        props: {
          colors: L ? ['#2b36e8', '#ff8a3d', '#ffd6a5'] : ['#6f78ff', '#ff9b57', '#ffe2c2'],
          lightMode: L,
          intensity: 1.15,
          autoDemo: true,
          autoSpeed: 0.5,
          autoIntensity: 2.2,
        },
      },
      {
        key: 'C3',
        title: 'Slow Smoke',
        note: 'Thick and slow: big cursor, long memory, lazy curls of cobalt and violet smoke.',
        slug: 'liquid-ether',
        is: LiquidEther,
        props: {
          colors: L ? ['#2b36e8', '#6a3fd6', '#c3b5ff'] : ['#5560ff', '#9a7bff', '#d9d0ff'],
          lightMode: L,
          persistence: 0.96,
          cursorSize: 190,
          mouseForce: 26,
          resolution: 0.6,
          autoDemo: true,
          autoSpeed: 0.25,
          autoIntensity: 1.6,
        },
      },
      {
        key: 'C4',
        title: 'Splash Cursor',
        note: 'Quiet until you move: every stroke of the cursor splashes a swirl of fluid that fades away.',
        slug: 'splash-cursor',
        is: SplashCursor,
        props: {
          colors: L ? ['#2b36e8', '#5a63ff', '#8f98ff'] : ['#4b56ff', '#8f98ff', '#ece8e0'],
          rainbow: false,
          contained: true,
          theme: L ? 'light' : 'dark',
          swirl: 8,
          glow: 0.35,
          intro: true,
        },
      },
      {
        key: 'C5',
        title: 'Ferrofluid',
        note: 'A magnetic liquid metal that rises into spikes and leans toward the cursor.',
        slug: 'ferrofluid',
        is: Ferrofluid,
        props: {
          colors: L ? ['#7c84ff', '#2b36e8', '#141a8f'] : ['#dfe2ff', '#8f98ff', '#4b56ff'],
          lightMode: L,
          mouseInteraction: true,
          clickPulse: true,
          speed: 0.6,
          opacity: 1,
        },
      },
    ].map((o) => ({ ...o, item: find(o.slug) }));
  });
</script>

<template>
  <div class="mx-auto max-w-[1400px] px-5 pt-12 pb-40 sm:px-8">
    <p class="label text-muted-foreground">Test page · round 2</p>
    <h1 class="mt-3 font-serif text-5xl leading-none tracking-[-0.02em] sm:text-6xl">
      Variations of <em class="text-brand">C</em>
    </h1>
    <p class="mt-4 max-w-2xl text-muted-foreground">
      All of these react to the cursor. Move over each one, click inside it, and try light
      and dark mode. Tell me the ones you like, then the one for the hero.
    </p>

    <div class="mt-10 space-y-10">
      <section v-for="o in options" :key="o.key">
        <div class="mb-3 flex flex-wrap items-baseline justify-between gap-3">
          <p class="flex items-baseline gap-3">
            <span class="font-serif text-4xl leading-none text-brand">{{ o.key }}</span>
            <span class="font-serif text-2xl">{{ o.title }}</span>
            <span v-if="o.item" class="label text-muted-foreground">No. {{ o.item.code.slice(1) }}</span>
          </p>
          <p class="max-w-xl text-sm text-muted-foreground">{{ o.note }}</p>
        </div>

        <div class="relative isolate h-[min(620px,72vh)] overflow-hidden rounded-[22px] border border-border bg-background">
          <ClientOnly>
            <div class="absolute inset-0 -z-10">
              <component :is="o.is" v-bind="o.props" class="absolute inset-0 size-full" />
            </div>
          </ClientOnly>

          <div class="pointer-events-none flex h-full flex-col items-center justify-center px-6 text-center">
            <p class="label rounded-full border border-border bg-background/60 px-3.5 py-1.5 text-muted-foreground backdrop-blur-md">
              Vol. 01 · A personal collection
            </p>
            <p class="mt-6 font-serif text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.92] tracking-[-0.03em]">
              A cabinet of<br /><em class="text-brand">moving</em> interfaces.
            </p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
