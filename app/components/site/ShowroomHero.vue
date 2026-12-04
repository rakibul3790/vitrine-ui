<script setup lang="ts">
  import LiquidEther from '@registry/new-york/liquid-ether/LiquidEther.vue';

  const { catalog, find } = useCatalog();
  const colorMode = useColorMode();
  const light = computed(() => colorMode.value === 'light');
  const ink = find('liquid-ether');

  // Ink wash: a monochrome fluid that drifts on its own and follows the
  // cursor, leaving long soft trails like ink spreading in water.
  const inkColors = computed(() =>
    light.value ? ['#1d1b17', '#4a463f', '#9a958a'] : ['#ece8e0', '#b8b2a6', '#6f6a60'],
  );

  const stats = computed(() => [
    { value: catalog.total, label: 'Exhibits' },
    { value: catalog.categories.length, label: 'Rooms' },
    { value: catalog.ready, label: 'Live previews' },
    { value: '#001', label: 'Permanent numbers' },
  ]);
</script>

<template>
  <section id="hero" class="@container relative isolate flex min-h-[calc(100dvh-4rem)] flex-col overflow-hidden border-b border-border">
    <!-- Ink that drifts on its own and follows the cursor; the head sits above it -->
    <ClientOnly>
      <div
        class="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,black_75%,transparent)]"
        aria-hidden="true"
      >
        <LiquidEther
          class="absolute inset-0 size-full"
          :colors="inkColors"
          :light-mode="light"
          :persistence="0.9"
          :cursor-size="140"
          :mouse-force="16"
          :auto-demo="true"
          :auto-speed="0.35"
          :auto-intensity="1.8"
        />
      </div>
      <div class="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1400px] @5xl:block">
        <div class="pointer-events-auto absolute top-[6%] right-0 bottom-[10%] w-[46%]">
          <HeroHead />
        </div>
      </div>
    </ClientOnly>

    <div class="pointer-events-none mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-center justify-center px-5 pt-16 pb-24 text-center sm:px-8 @5xl:items-start @5xl:text-left">
      <div class="pointer-events-auto flex flex-col items-center @5xl:max-w-[54%] @5xl:items-start">
      <p v-reveal class="label flex items-center gap-3 rounded-full border border-border bg-background/60 px-3.5 py-1.5 text-muted-foreground backdrop-blur-md">
        <span class="size-1.5 rounded-full bg-brand"></span>
        <span>Vol. 01</span>
        <span class="h-px w-6 bg-border"></span>
        <span>A personal collection</span>
      </p>

      <h1 v-reveal="90" class="mt-8 font-serif text-[clamp(3.2rem,8.5vw,8rem)] @5xl:text-[clamp(4rem,6.4vw,7rem)] leading-[0.9] tracking-[-0.03em] text-foreground">
        A cabinet of<br />
        <em class="text-brand">moving</em> interfaces.
      </h1>

      <p v-reveal="180" class="mx-auto mt-8 max-w-[36rem] @5xl:mx-0 text-[17px] leading-relaxed text-muted-foreground">
        {{ catalog.total }} animated components, each catalogued under its own
        number. Browse the rooms, keep what you like, and copy one prompt that
        any AI can follow to build them into your project.
      </p>

      <div v-reveal="260" class="mt-10 flex flex-wrap items-center justify-center gap-3 @5xl:justify-start">
        <a
          href="#showroom"
          class="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background shadow-[0_10px_30px_-12px_rgb(0_0_0/0.5)] transition hover:opacity-90 active:scale-[0.98]"
        >
          Enter the showroom
          <Icon name="lucide:arrow-down" class="size-4" />
        </a>
        <NuxtLink
          v-if="ink"
          :to="`/c/${ink.id}`"
          class="group inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background/60 px-5 text-sm text-foreground/80 backdrop-blur-md transition hover:border-foreground/30 hover:text-foreground"
        >
          This ink is No. {{ ink.code.slice(1) }}
          <Icon name="lucide:arrow-up-right" class="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </NuxtLink>
      </div>

      <dl v-reveal="340" class="mt-16 grid w-full max-w-3xl @5xl:mt-14 @5xl:max-w-xl grid-cols-2 overflow-hidden rounded-2xl border border-border bg-background/55 backdrop-blur-md sm:grid-cols-4">
        <div
          v-for="(s, i) in stats"
          :key="s.label"
          :class="[
            'flex flex-col items-center gap-1 px-4 py-4',
            i > 0 ? 'sm:border-l sm:border-border' : '',
            i % 2 === 1 ? 'max-sm:border-l max-sm:border-border' : '',
            i > 1 ? 'max-sm:border-t max-sm:border-border' : '',
          ]"
        >
          <dt class="order-2 label text-muted-foreground">{{ s.label }}</dt>
          <dd class="order-1 font-serif text-3xl leading-none text-foreground tabular-nums">{{ s.value }}</dd>
        </div>
      </dl>
      </div>
    </div>

    <!-- A small note on what the cursor does -->
    <p
      class="pointer-events-none absolute top-6 right-5 hidden items-center gap-2 rounded-full border border-border/70 bg-background/55 px-3 py-1.5 font-mono text-[11px] tracking-wide text-muted-foreground backdrop-blur-md sm:right-8 lg:flex"
    >
      <Icon name="lucide:mouse-pointer-2" class="size-3" />
      Move the cursor to stir the ink · hover the head to colour it
    </p>

    <!-- Scroll cue -->
    <a
      href="#showroom"
      class="group absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition hover:text-foreground"
      aria-label="Scroll to the showroom"
    >
      <span class="label">Scroll</span>
      <span class="relative h-10 w-px overflow-hidden bg-border">
        <span class="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-foreground"></span>
      </span>
    </a>
  </section>
</template>
