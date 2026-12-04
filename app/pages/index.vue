<script setup lang="ts">
  import { useResizeObserver, useScroll } from '@vueuse/core';
  import type { CatalogItem } from '~/composables/use-catalog';

  const route = useRoute();
  const router = useRouter();
  const { items, categories, category, search } = useCatalog();

  const activeCat = computed(() =>
    typeof route.query.cat === 'string' && category(route.query.cat) ? route.query.cat : 'all',
  );
  const liveOnly = computed(() => route.query.live === '1');
  const query = computed(() => (typeof route.query.q === 'string' ? route.query.q : ''));

  function setQuery(patch: Record<string, string | undefined>) {
    router.replace({ query: { ...route.query, ...patch } });
  }

  const inCategory = computed(() =>
    activeCat.value === 'all' ? items : items.filter((c) => c.category === activeCat.value),
  );
  const filtered = computed(() => {
    const list = search(inCategory.value, query.value);
    return liveOnly.value ? list.filter((c) => c.status === 'ready') : list;
  });

  const tabs = computed(() => [
    { slug: 'all', name: 'All', count: items.length, index: '' },
    ...categories.map((c, i) => ({ ...c, index: String(i + 1).padStart(2, '0') })),
  ]);

  // Bento rhythm, in catalogue order: every run of eight has one big card and
  // one tall card, and the next run mirrors it. Each run fills exactly three
  // rows of a four-column grid.
  const RHYTHM: Array<'big' | 'tall' | 'normal'> = [
    'big', 'normal', 'normal', 'tall', 'normal', 'normal', 'normal', 'normal',
    'normal', 'tall', 'normal', 'normal', 'big', 'normal', 'normal', 'normal',
  ];
  function layoutFor(_item: CatalogItem, i: number) {
    return RHYTHM[i % RHYTHM.length];
  }

  // Rooms rail: fades and arrows show only where there is more to scroll.
  const rail = useTemplateRef<HTMLElement>('rail');
  const { arrivedState, x: railX } = useScroll(rail);
  const railOverflows = ref(false);
  useResizeObserver(rail, () => {
    const el = rail.value;
    railOverflows.value = !!el && el.scrollWidth > el.clientWidth + 2;
  });
  function nudge(dir: 1 | -1) {
    rail.value?.scrollBy({ left: dir * rail.value.clientWidth * 0.6, behavior: 'smooth' });
  }
  watch(activeCat, async (slug) => {
    await nextTick();
    rail.value?.querySelector<HTMLElement>(`[data-room="${slug}"]`)?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  });
  const railMask = computed(() => {
    if (!railOverflows.value) return undefined;
    const l = arrivedState.left ? 'black' : 'transparent';
    const r = arrivedState.right ? 'black' : 'transparent';
    void railX.value;
    return { maskImage: `linear-gradient(to right, ${l}, black 40px, black calc(100% - 40px), ${r})` };
  });

  const current = computed(() => (activeCat.value === 'all' ? null : category(activeCat.value)));
  const roomNumber = computed(() =>
    current.value ? String(categories.findIndex((c) => c.slug === current.value!.slug) + 1).padStart(2, '0') : null,
  );
</script>

<template>
  <div>
    <ShowroomHero v-if="!query" />

    <!-- Rooms -->
    <div
      id="showroom"
      class="sticky top-[var(--header-h)] z-30 scroll-mt-14 border-b border-border/80 bg-background/80 backdrop-blur-xl backdrop-saturate-150 transition-[top] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]"
    >
      <div class="mx-auto flex max-w-[1400px] items-center gap-3 px-5 py-3 sm:px-8">
        <div class="relative flex min-w-0 flex-1 items-center">
          <button
            v-if="railOverflows && !arrivedState.left"
            type="button"
            class="absolute left-0 z-10 grid size-8 place-items-center rounded-full border border-border bg-background text-muted-foreground shadow-sm transition hover:text-foreground"
            aria-label="Scroll rooms left"
            @click="nudge(-1)"
          >
            <Icon name="lucide:chevron-left" class="size-4" />
          </button>
          <nav
            ref="rail"
            class="no-scrollbar flex min-w-0 flex-1 gap-1.5 overflow-x-auto scroll-smooth"
            :style="railMask"
            aria-label="Rooms"
          >
            <button
              v-for="t in tabs"
              :key="t.slug"
              type="button"
              :data-room="t.slug"
              :class="[
                'group flex h-9 shrink-0 items-center gap-2 rounded-full border px-3.5 text-[13px] transition duration-200',
                activeCat === t.slug
                  ? 'border-foreground bg-foreground text-background shadow-[0_6px_16px_-8px_rgb(0_0_0/0.45)]'
                  : 'border-border bg-card/60 text-foreground/75 hover:border-foreground/30 hover:text-foreground',
              ]"
              :aria-pressed="activeCat === t.slug"
              @click="setQuery({ cat: t.slug === 'all' ? undefined : t.slug })"
            >
              <span
                v-if="t.index"
                :class="['font-mono text-[10px]', activeCat === t.slug ? 'text-background/55' : 'text-muted-foreground/70']"
              >{{ t.index }}</span>
              <span class="font-medium">{{ t.name }}</span>
              <span
                :class="[
                  'rounded-full px-1.5 font-mono text-[10px] leading-[18px]',
                  activeCat === t.slug ? 'bg-background/15 text-background/80' : 'bg-muted text-muted-foreground',
                ]"
              >{{ t.count }}</span>
            </button>
          </nav>
          <button
            v-if="railOverflows && !arrivedState.right"
            type="button"
            class="absolute right-0 z-10 grid size-8 place-items-center rounded-full border border-border bg-background text-muted-foreground shadow-sm transition hover:text-foreground"
            aria-label="Scroll rooms right"
            @click="nudge(1)"
          >
            <Icon name="lucide:chevron-right" class="size-4" />
          </button>
        </div>

        <span class="hidden h-6 w-px shrink-0 bg-border sm:block"></span>

        <div class="relative flex h-9 shrink-0 items-center rounded-full border border-border bg-card/60 p-[3px] text-[12.5px]" role="group" aria-label="Show">
          <span
            :class="[
              'absolute top-[3px] bottom-[3px] left-[3px] w-[calc(50%-3px)] rounded-full bg-foreground transition-transform duration-300 ease-out',
              liveOnly ? 'translate-x-full' : 'translate-x-0',
            ]"
            aria-hidden="true"
          ></span>
          <button
            type="button"
            :class="['relative z-10 w-14 rounded-full py-1 font-medium transition-colors', !liveOnly ? 'text-background' : 'text-muted-foreground hover:text-foreground']"
            :aria-pressed="!liveOnly"
            @click="setQuery({ live: undefined })"
          >
            All
          </button>
          <button
            type="button"
            :class="['relative z-10 flex w-14 items-center justify-center gap-1.5 rounded-full py-1 font-medium transition-colors', liveOnly ? 'text-background' : 'text-muted-foreground hover:text-foreground']"
            :aria-pressed="liveOnly"
            @click="setQuery({ live: '1' })"
          >
            <span class="size-1.5 rounded-full bg-brand"></span>
            Live
          </button>
        </div>
      </div>
    </div>

    <section class="mx-auto max-w-[1400px] px-5 pt-10 pb-40 sm:px-8">
      <header :key="`${activeCat}-${query}`" v-reveal class="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <p class="label text-muted-foreground">
            <template v-if="query">Search</template>
            <template v-else-if="current">Room {{ roomNumber }}</template>
            <template v-else>The whole collection</template>
          </p>
          <h2 class="mt-2 font-serif text-4xl leading-none tracking-[-0.015em] sm:text-5xl">
            <template v-if="query">“{{ query }}”</template>
            <template v-else-if="current">{{ current.name }}</template>
            <template v-else>All exhibits</template>
          </h2>
        </div>
        <div class="flex items-center gap-3">
          <button
            v-if="query"
            type="button"
            class="label rounded-full border border-border px-3 py-1.5 text-muted-foreground transition hover:text-foreground"
            @click="setQuery({ q: undefined })"
          >
            Clear search
          </button>
          <p class="font-mono text-xs text-muted-foreground">
            {{ filtered.length }} {{ filtered.length === 1 ? 'exhibit' : 'exhibits' }}
          </p>
        </div>
      </header>

      <div class="@container">
        <div
          v-if="filtered.length"
          class="grid auto-rows-[200px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[224px] @3xl:grid-cols-3 @5xl:grid-cols-4"
        >
          <ComponentCard
            v-for="(item, i) in filtered"
            :key="item.id"
            :item="item"
            v-reveal="(i % 4) * 70"
            :layout="layoutFor(item, i)"
          />
        </div>

        <div v-else class="grid place-items-center rounded-2xl border border-dashed border-border py-24 text-center">
          <p class="font-serif text-3xl">Nothing on display</p>
          <p class="mt-2 text-sm text-muted-foreground">Try a number like 142, a name, or a tag such as 3d or webgl.</p>
        </div>
      </div>
    </section>

    <SiteFooter />
  </div>
</template>
