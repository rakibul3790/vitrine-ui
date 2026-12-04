<script setup lang="ts">
  import { useElementSize, useElementVisibility } from '@vueuse/core';
  import type { CatalogItem } from '~/composables/use-catalog';

  const props = withDefaults(
    defineProps<{ item: CatalogItem; layout?: 'big' | 'wide' | 'tall' | 'normal' }>(),
    { layout: undefined },
  );

  // Card footprint in the bento grid. Callers may vary big cards for rhythm.
  const shape = computed(
    () =>
      props.layout ??
      ({ lg: 'big', wide: 'wide', md: 'normal', sm: 'normal' } as const)[props.item.size],
  );

  const { category } = useCatalog();
  const { has, toggle } = usePicks();
  const cat = computed(() => category(props.item.category));
  const picked = computed(() => has(props.item.id));
  const number = computed(() => props.item.code.slice(1));

  // Each demo renders on a fixed stage and is scaled to cover the preview,
  // so it keeps the layout it was designed for.
  const STAGES = {
    big: [960, 600],
    wide: [960, 420],
    tall: [520, 760],
    normal: [560, 420],
  } as const;
  const stage = computed(() => STAGES[shape.value]);

  const frame = useTemplateRef<HTMLElement>('frame');
  const visible = useElementVisibility(frame, { rootMargin: '120px' });
  const { width, height } = useElementSize(frame);
  const ready = computed(() => props.item.status === 'ready');
  const isLive = useLiveTile(`card-${props.item.id}`, computed(() => ready.value && visible.value));
  const demo = ready.value ? useDemoModule(props.item.slug) : null;
  const scale = computed(() => {
    const [w, h] = stage.value;
    return Math.max((width.value || w) / w, (height.value || h) / h);
  });

  // Demos fill their panel and hide their control panes inside a card.
  provide('component-demo-code', ref(''));
  provide('component-demo-refreshable', ref(false));
  provide('gallery-preview', true);

  const span = computed(
    () => ({ big: 'col-span-2 row-span-2', wide: 'col-span-2', tall: 'row-span-2', normal: '' })[shape.value],
  );
</script>

<template>
  <NuxtLink
    :to="`/c/${item.id}`"
    :class="[
      'group relative isolate flex flex-col overflow-hidden rounded-[14px] border border-border bg-card outline-none transition duration-300 hover:border-foreground/20 hover:shadow-[0_24px_48px_-28px_rgb(0_0_0/0.35)] focus-visible:ring-4 focus-visible:ring-brand-soft',
      span,
    ]"
    :aria-label="`No. ${number}, ${item.name}`"
  >
    <!-- Preview -->
    <div ref="frame" class="relative min-h-0 flex-1 overflow-hidden bg-stage">
      <div
        v-if="isLive && demo"
        class="pointer-events-none absolute top-1/2 left-1/2"
        :style="{
          width: `${stage[0]}px`,
          height: `${stage[1]}px`,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }"
        aria-hidden="true"
        inert
      >
        <component :is="demo" />
      </div>

      <div v-else class="hatch absolute inset-0 grid place-items-center" aria-hidden="true">
        <div class="flex flex-col items-center gap-2 text-center">
          <span
            :class="[
              'font-serif leading-none text-foreground/15 transition-colors duration-300 group-hover:text-foreground/25',
              shape === 'big' ? 'text-[7rem]' : shape === 'tall' ? 'text-7xl' : 'text-6xl',
            ]"
          >
            {{ number }}
          </span>
          <span v-if="!ready" class="label text-muted-foreground/70">Preview soon</span>
        </div>
      </div>

      <!-- Keep -->
      <button
        type="button"
        :class="[
          'absolute top-2.5 right-2.5 z-10 flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium backdrop-blur-md transition',
          picked
            ? 'border-transparent bg-brand text-brand-ink'
            : 'border-border bg-card/85 text-foreground opacity-0 group-hover:opacity-100 focus-visible:opacity-100 max-sm:opacity-100',
        ]"
        :aria-label="picked ? `Remove No. ${number} from picks` : `Keep No. ${number} in picks`"
        :aria-pressed="picked"
        @click.prevent.stop="toggle(item.id)"
      >
        <Icon :name="picked ? 'lucide:bookmark-check' : 'lucide:bookmark-plus'" class="size-3.5" />
        <span class="max-sm:hidden">{{ picked ? 'Kept' : 'Keep' }}</span>
      </button>
    </div>

    <!-- Museum label -->
    <div class="flex items-start gap-3 border-t border-border px-3.5 py-2.5">
      <div class="min-w-0 flex-1">
        <p
          :class="[
            'text-foreground',
            shape === 'big' ? 'font-serif text-[22px] leading-tight' : 'line-clamp-2 text-[13.5px] leading-snug font-medium sm:line-clamp-1',
          ]"
          :title="item.name"
        >
          {{ item.name }}
        </p>
        <p class="label mt-0.5 truncate text-muted-foreground">
          No. {{ number }}<span class="mx-1.5 opacity-50">·</span>{{ cat?.name }}
        </p>
        <p v-if="shape === 'big' || shape === 'tall'" :class="['mt-1.5 max-w-lg text-[13px] text-muted-foreground', shape === 'big' ? 'line-clamp-2' : 'line-clamp-2 max-sm:hidden']">
          {{ item.description }}
        </p>
      </div>
      <span
        v-if="ready"
        class="label mt-0.5 flex shrink-0 items-center gap-1.5 text-foreground/80"
        title="Live preview"
      >
        <span class="relative flex size-1.5">
          <span class="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60"></span>
          <span class="relative inline-flex size-1.5 rounded-full bg-brand"></span>
        </span>
        Live
      </span>
    </div>
  </NuxtLink>
</template>
