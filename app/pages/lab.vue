<script setup lang="ts">
  // Temporary page: hero background candidates, side by side, each under the
  // real headline so they can be judged in place. Remove once one is chosen.
  import Threads from '@registry/new-york/threads/Threads.vue';
  import Topography from '@registry/new-york/topography/Topography.vue';
  import LiquidEther from '@registry/new-york/liquid-ether/LiquidEther.vue';
  import Silk from '@registry/new-york/silk/Silk.vue';
  import Antigravity from '@registry/new-york/antigravity/Antigravity.vue';

  useHead({ title: 'Hero backgrounds · Vitrine', meta: [{ name: 'robots', content: 'noindex' }] });

  const { find } = useCatalog();
  const colorMode = useColorMode();
  const light = computed(() => colorMode.value === 'light');
  const ink = computed(() => (light.value ? '#1d1b17' : '#ece8e0'));
  const cobalt = computed(() => (light.value ? '#2b36e8' : '#8f98ff'));

  const options = [
    { key: 'A', slug: 'threads', title: 'Threads', note: 'Fine ink threads that drift and part around the cursor. Quiet and editorial.' },
    { key: 'B', slug: 'topography', title: 'Topography', note: 'Contour lines of a slowly shifting landscape, like an old survey map.' },
    { key: 'C', slug: 'liquid-ether', title: 'Liquid Ether', note: 'A soft fluid of cobalt ink you can stir with the cursor. The most playful.' },
    { key: 'D', slug: 'silk', title: 'Silk', note: 'Slow folds of silk catching a cobalt sheen. Calm and luxurious.' },
    { key: 'E', slug: 'antigravity', title: 'Current: Antigravity', note: 'What the hero uses now, for comparison.' },
  ].map((o) => ({ ...o, item: find(o.slug) }));
</script>

<template>
  <div class="mx-auto max-w-[1400px] px-5 pt-12 pb-40 sm:px-8">
    <p class="label text-muted-foreground">Test page</p>
    <h1 class="mt-3 font-serif text-5xl leading-none tracking-[-0.02em] sm:text-6xl">
      Pick a hero <em class="text-brand">background</em>
    </h1>
    <p class="mt-4 max-w-2xl text-muted-foreground">
      Each option runs under the real headline. Move your cursor over them, try light and dark
      mode, and tell me the letter you like.
    </p>

    <div class="mt-10 space-y-10">
      <section v-for="o in options" :key="o.key">
        <div class="mb-3 flex flex-wrap items-baseline justify-between gap-3">
          <p class="flex items-baseline gap-3">
            <span class="font-serif text-4xl leading-none text-brand">{{ o.key }}</span>
            <span class="font-serif text-2xl">{{ o.title }}</span>
            <span v-if="o.item" class="label text-muted-foreground">No. {{ o.item.code.slice(1) }}</span>
          </p>
          <p class="text-sm text-muted-foreground">{{ o.note }}</p>
        </div>

        <div class="relative isolate h-[min(620px,72vh)] overflow-hidden rounded-[22px] border border-border bg-background">
          <ClientOnly>
            <div class="absolute inset-0 -z-10">
              <Threads
                v-if="o.slug === 'threads'"
                :color="ink"
                :accent-color="cobalt"
                :line-count="42"
                :amplitude="1.1"
                :speed="0.5"
                :thickness="0.9"
                :opacity="light ? 0.75 : 0.85"
                enable-mouse-interaction
              />
              <Topography
                v-else-if="o.slug === 'topography'"
                :color="cobalt"
                :line-count="38"
                :speed="0.35"
                :opacity="light ? 0.7 : 0.85"
                mouse-interaction
              />
              <LiquidEther
                v-else-if="o.slug === 'liquid-ether'"
                :colors="light ? ['#2b36e8', '#7c84ff', '#c7cbff'] : ['#4b56ff', '#8f98ff', '#ece8e0']"
                :light-mode="light"
                auto-demo
                :auto-speed="0.45"
                :auto-intensity="2"
              />
              <Silk
                v-else-if="o.slug === 'silk'"
                :color="light ? '#d8d2c4' : '#17171d'"
                :sheen-color="cobalt"
                :speed="0.6"
                :light-mode="light"
                mouse-interaction
              />
              <Antigravity
                v-else
                :colors="light ? ['#2b36e8', '#1d1b17', '#6f78ff', '#8a8578'] : ['#8f98ff', '#ece8e0', '#4b56ff', '#b8b2a6']"
                :count="1700"
                :particle-size="0.8"
                :rotation-speed="0.35"
                :ambient="light ? 0.42 : 0.36"
                :light-mode="light"
              />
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
