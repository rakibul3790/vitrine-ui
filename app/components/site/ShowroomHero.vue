<script setup lang="ts">
  import { useIntersectionObserver } from '@vueuse/core';
  import LiquidEther from '@registry/new-york/liquid-ether/LiquidEther.vue';

  const { catalog, find } = useCatalog();
  const colorMode = useColorMode();
  const light = computed(() => colorMode.value === 'light');
  const ink = find('liquid-ether');

  // Midnight Smoke: deep blue ink that drifts on its own and follows the
  // cursor, leaving long soft trails like ink spreading in water.
  const inkColors = computed(() =>
    light.value ? ['#1b2a8f', '#2b36e8', '#9aa6ff'] : ['#1b2a8f', '#4b56ff', '#a9b8ff'],
  );

  const stats = computed(() => [
    { value: catalog.total, label: 'Exhibits' },
    { value: catalog.categories.length, label: 'Rooms' },
    { value: catalog.ready, label: 'Live previews' },
    { value: '#001', label: 'Numbered' },
  ]);

  // The numbers count up once, the first time the row comes into view.
  const statsRow = useTemplateRef<HTMLElement>('statsRow');
  const progress = ref(0);
  const { stop } = useIntersectionObserver(statsRow, ([e]) => {
    if (!e?.isIntersecting) return;
    stop();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progress.value = 1;
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1400);
      progress.value = 1 - Math.pow(1 - t, 3);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  const shown = (v: number | string) => (typeof v === 'number' ? Math.round(v * progress.value) : v);
</script>

<template>
  <section id="hero" class="@container relative isolate flex min-h-[calc(100dvh-4rem)] flex-col overflow-hidden border-b border-border">
    <!-- Blue ink that drifts on its own and follows the cursor; the head sits above it -->
    <ClientOnly>
      <div
        class="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,black_75%,transparent)]"
        aria-hidden="true"
      >
        <LiquidEther
          class="absolute inset-0 size-full"
          :colors="inkColors"
          :light-mode="light"
          :persistence="0.96"
          :cursor-size="190"
          :mouse-force="26"
          :resolution="0.6"
          :auto-demo="true"
          :auto-speed="0.25"
          :auto-intensity="1.6"
        />
        <!-- A soft wash behind the text so it stays easy to read on the ink -->
        <div class="absolute inset-0 hidden bg-[linear-gradient(to_right,var(--background)_0%,color-mix(in_oklab,var(--background)_55%,transparent)_34%,transparent_58%)] @5xl:block"></div>
      </div>
      <div class="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1400px] @5xl:block">
        <div class="pointer-events-auto absolute top-[7%] right-[4%] bottom-[11%] w-[42%]">
          <HeroHead />
        </div>
      </div>
    </ClientOnly>

    <div class="pointer-events-none mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-center justify-center px-5 pt-16 pb-24 text-center sm:px-8 @5xl:items-start @5xl:pl-[clamp(3rem,6vw,6.5rem)] @5xl:text-left">
      <div class="pointer-events-auto flex flex-col items-center @5xl:max-w-[50%] @5xl:items-start">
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

      <dl
        ref="statsRow"
        v-reveal="340"
        class="mt-16 grid w-full max-w-2xl grid-cols-2 gap-y-7 border-t border-foreground/15 pt-6 sm:grid-cols-4 @5xl:mt-14 @5xl:max-w-[38rem]"
      >
        <div
          v-for="(s, i) in stats"
          :key="s.label"
          :class="[
            'flex flex-col items-center px-3 @5xl:items-start @5xl:px-5',
            i % 2 === 1 ? 'border-l border-foreground/10' : '',
            i === 2 ? 'sm:border-l sm:border-foreground/10' : '',
            i === 0 ? '@5xl:pl-0' : '',
          ]"
        >
          <dt class="order-2 mt-2.5 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.12em] whitespace-nowrap text-muted-foreground uppercase">
            <span class="text-brand">{{ String(i + 1).padStart(2, '0') }}</span>
            {{ s.label }}
          </dt>
          <dd class="order-1 font-serif text-[2.75rem] leading-[0.85] tracking-[-0.02em] text-foreground tabular-nums">
            {{ shown(s.value) }}
          </dd>
        </div>
      </dl>
      </div>
    </div>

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
