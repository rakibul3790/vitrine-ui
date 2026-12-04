<script setup lang="ts">
  const route = useRoute();
  const { items, categories, category, search } = useCatalog();
  const { picks } = usePicks();
  const { isExpanded, toggleSection, expandSection, collapseAll, expanded, closeSidebar, closeDrawer } = useUi();

  const filter = ref('');
  const scroller = useTemplateRef<HTMLElement>('scroller');

  const activeId = computed(() => (route.path.startsWith('/c/') ? Number(route.params.id) : null));
  const activeCat = computed(() =>
    route.path === '/' && typeof route.query.cat === 'string' ? route.query.cat : null,
  );

  const sections = computed(() =>
    categories.map((cat, i) => {
      const all = items.filter((c) => c.category === cat.slug);
      return {
        ...cat,
        index: String(i + 1).padStart(2, '0'),
        items: filter.value ? search(all, filter.value) : all,
      };
    }),
  );
  const filtering = computed(() => filter.value.trim() !== '');
  const open = (slug: string) => filtering.value || isExpanded(slug);

  // Opening an exhibit opens its section and brings the row into view.
  async function revealActive(id: number | null) {
    if (id === null) return;
    const c = items.find((x) => x.id === id);
    if (!c) return;
    expandSection(c.category);
    await nextTick();
    const box = scroller.value;
    const row = box?.querySelector<HTMLElement>(`[data-id="${id}"]`);
    if (!box || !row) return;
    const r = row.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    // Leave room for the sticky section heading; centre the row if it is out of view.
    if (r.top < b.top + 48 || r.bottom > b.bottom) {
      box.scrollTo({ top: box.scrollTop + (r.top - b.top) - box.clientHeight / 2 + r.height / 2 });
    }
  }
  watch(activeId, revealActive);
  onMounted(() => revealActive(activeId.value));

  function onPick() {
    closeDrawer();
  }
</script>

<template>
  <div class="flex h-full flex-col bg-background">
    <!-- Head -->
    <div class="space-y-3 border-b border-border px-3 pt-4 pb-3">
      <div class="flex items-center justify-between px-1">
        <p class="label text-muted-foreground">Index</p>
        <div class="flex items-center gap-1">
          <button
            type="button"
            class="label rounded-md px-1.5 py-1 text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:opacity-40"
            :disabled="!expanded.length"
            title="Collapse every section"
            @click="collapseAll"
          >
            Collapse
          </button>
          <button
            type="button"
            class="grid size-7 place-items-center rounded-md text-muted-foreground transition hover:bg-muted hover:text-foreground"
            aria-label="Close the index"
            title="Close (Ctrl B)"
            @click="closeSidebar"
          >
            <Icon name="lucide:x" class="size-4" />
          </button>
        </div>
      </div>
      <div class="relative">
        <Icon name="lucide:list-filter" class="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
        <input
          v-model="filter"
          type="text"
          placeholder="Filter the index"
          aria-label="Filter the index"
          class="h-8 w-full rounded-lg border border-border bg-card pr-7 pl-8 text-[13px] outline-none transition placeholder:text-muted-foreground/80 focus:border-brand-line"
        />
        <button
          v-if="filter"
          type="button"
          class="absolute top-1/2 right-1.5 grid size-5 -translate-y-1/2 place-items-center rounded text-muted-foreground hover:text-foreground"
          aria-label="Clear filter"
          @click="filter = ''"
        >
          <Icon name="lucide:x" class="size-3" />
        </button>
      </div>
      <div class="space-y-0.5">
        <NuxtLink
          to="/"
          :class="[
            'flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] transition',
            route.path === '/' && !activeCat ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
          ]"
          @click="onPick"
        >
          <Icon name="lucide:layout-grid" class="size-4" />
          <span class="flex-1">All exhibits</span>
          <span class="font-mono text-[11px] text-muted-foreground">{{ items.length }}</span>
        </NuxtLink>
        <NuxtLink
          to="/picks"
          :class="[
            'flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] transition',
            route.path === '/picks' ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
          ]"
          @click="onPick"
        >
          <Icon name="lucide:bookmark" class="size-4" />
          <span class="flex-1">Your picks</span>
          <span class="font-mono text-[11px] text-muted-foreground">{{ picks.length }}</span>
        </NuxtLink>
      </div>
    </div>

    <!-- Sections: each heading sticks to the top while you scroll its list -->
    <div ref="scroller" class="flex-1 overflow-y-auto overscroll-contain pb-6">
      <section v-for="s in sections" :key="s.slug" v-show="!filtering || s.items.length">
        <div class="sticky top-0 z-10 border-b border-border/70 bg-background/95 backdrop-blur">
          <div class="flex items-center">
            <button
              type="button"
              class="group flex min-w-0 flex-1 items-center gap-2.5 px-4 py-2.5 text-left"
              :aria-expanded="open(s.slug)"
              @click="toggleSection(s.slug)"
            >
              <span class="font-mono text-[10.5px] text-muted-foreground/70">{{ s.index }}</span>
              <span
                :class="[
                  'flex-1 truncate text-[13px] font-medium transition',
                  open(s.slug) || activeCat === s.slug ? 'text-foreground' : 'text-foreground/75 group-hover:text-foreground',
                ]"
              >
                {{ s.name }}
              </span>
              <span class="font-mono text-[11px] text-muted-foreground">{{ filtering ? s.items.length : s.count }}</span>
              <Icon
                name="lucide:chevron-down"
                :class="['size-3.5 text-muted-foreground transition-transform duration-200', open(s.slug) ? '' : '-rotate-90']"
              />
            </button>
          </div>
        </div>

        <ul v-if="open(s.slug)" class="py-1.5">
          <li>
            <NuxtLink
              :to="{ path: '/', query: { cat: s.slug } }"
              class="flex items-center gap-2 py-1.5 pr-4 pl-[3.1rem] text-[12px] text-muted-foreground transition hover:text-brand"
              @click="onPick"
            >
              <Icon name="lucide:layout-grid" class="size-3" />
              View {{ s.name.toLowerCase() }} in the showroom
            </NuxtLink>
          </li>
          <li v-for="c in s.items" :key="c.id">
            <NuxtLink
              :to="`/c/${c.id}`"
              :data-id="c.id"
              :class="[
                'relative flex items-center gap-2.5 py-[5px] pr-4 pl-4 text-[13px] transition',
                activeId === c.id
                  ? 'bg-brand-soft text-foreground'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground',
              ]"
              :title="`No. ${c.code.slice(1)} · ${c.name}`"
              @click="onPick"
            >
              <span
                v-if="activeId === c.id"
                class="absolute inset-y-1 left-0 w-[2px] rounded-full bg-brand"
              ></span>
              <span class="w-7 shrink-0 font-mono text-[10.5px] text-muted-foreground/70">{{ c.code.slice(1) }}</span>
              <span class="min-w-0 flex-1 truncate">{{ c.name }}</span>
              <span v-if="c.status === 'ready'" class="size-1.5 shrink-0 rounded-full bg-brand" title="Live preview"></span>
            </NuxtLink>
          </li>
        </ul>
      </section>
      <p v-if="filtering && !sections.some((s) => s.items.length)" class="px-5 py-8 text-center text-[13px] text-muted-foreground">
        No exhibit matches “{{ filter }}”.
      </p>
    </div>
  </div>
</template>
