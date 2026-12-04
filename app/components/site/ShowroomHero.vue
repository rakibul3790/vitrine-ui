<script setup lang="ts">
  import Antigravity from '@registry/new-york/antigravity/Antigravity.vue';

  const { catalog, find } = useCatalog();
  const colorMode = useColorMode();
  const light = computed(() => colorMode.value === 'light');
  const field = find('antigravity');

  // A field of ink and cobalt dashes. It gathers into a slowly turning ring
  // around the cursor, and drifts on its own when the cursor is still.
  const palette = computed(() =>
    light.value ? ['#2b36e8', '#1d1b17', '#6f78ff', '#8a8578'] : ['#8f98ff', '#ece8e0', '#4b56ff', '#b8b2a6'],
  );

  const stats = computed(() => [
    { value: catalog.total, label: 'Exhibits' },
    { value: catalog.categories.length, label: 'Rooms' },
    { value: catalog.ready, label: 'Live previews' },
    { value: '#001', label: 'Permanent numbers' },
  ]);
</script>

<template>
  <section id="hero" class="relative isolate flex min-h-[calc(100dvh-4rem)] flex-col overflow-hidden border-b border-border">
    <!-- Always-moving particle field; the ring follows the cursor -->
    <ClientOnly>
      <div
        class="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,black_70%,transparent)]"
        aria-hidden="true"
      >
        <Antigravity
          class="absolute inset-0"
          :colors="palette"
          color-mode="conic"
          :color-speed="0.04"
          particle-shape="capsule"
          :count="1700"
          :particle-size="0.8"
          :particle-variance="1"
          :magnet-radius="10"
          :ring-radius="7"
          :field-strength="9"
          :wave-amplitude="1.1"
          :wave-count="3"
          :wave-speed="0.45"
          :rotation-speed="0.35"
          :pulse-speed="2.4"
          :depth-factor="1.2"
          :ambient="light ? 0.42 : 0.36"
          :lerp-speed="0.045"
          :auto-animate="true"
          :click-burst="true"
          :light-mode="light"
          :opacity="light ? 0.9 : 1"
        />
      </div>
    </ClientOnly>

    <div class="mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-center justify-center px-5 pt-16 pb-24 text-center sm:px-8">
      <p v-reveal class="label flex items-center gap-3 rounded-full border border-border bg-background/60 px-3.5 py-1.5 text-muted-foreground backdrop-blur-md">
        <span class="size-1.5 rounded-full bg-brand"></span>
        <span>Vol. 01</span>
        <span class="h-px w-6 bg-border"></span>
        <span>A personal collection</span>
      </p>

      <h1 v-reveal="90" class="mt-8 font-serif text-[clamp(3.2rem,8.5vw,8rem)] leading-[0.9] tracking-[-0.03em] text-foreground">
        A cabinet of<br />
        <em class="text-brand">moving</em> interfaces.
      </h1>

      <p v-reveal="180" class="mx-auto mt-8 max-w-[36rem] text-[17px] leading-relaxed text-muted-foreground">
        {{ catalog.total }} animated components, each catalogued under its own
        number. Browse the rooms, keep what you like, and copy one prompt that
        any AI can follow to build them into your project.
      </p>

      <div v-reveal="260" class="mt-10 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#showroom"
          class="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background shadow-[0_10px_30px_-12px_rgb(0_0_0/0.5)] transition hover:opacity-90 active:scale-[0.98]"
        >
          Enter the showroom
          <Icon name="lucide:arrow-down" class="size-4" />
        </a>
        <NuxtLink
          v-if="field"
          :to="`/c/${field.id}`"
          class="group inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background/60 px-5 text-sm text-foreground/80 backdrop-blur-md transition hover:border-foreground/30 hover:text-foreground"
        >
          This field is No. {{ field.code.slice(1) }}
          <Icon name="lucide:arrow-up-right" class="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </NuxtLink>
      </div>

      <dl v-reveal="340" class="mt-16 grid w-full max-w-3xl grid-cols-2 overflow-hidden rounded-2xl border border-border bg-background/55 backdrop-blur-md sm:grid-cols-4">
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
