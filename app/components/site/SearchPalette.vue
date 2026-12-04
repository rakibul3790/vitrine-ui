<script setup lang="ts">
  import { AnimatePresence, motion } from 'motion-v';
  import { onKeyStroke } from '@vueuse/core';
  import type { CatalogItem } from '~/composables/use-catalog';

  const router = useRouter();
  const { items, search, category, find } = useCatalog();
  const { paletteOpen } = useUi();

  const query = ref('');
  const active = ref(0);
  const input = useTemplateRef<HTMLInputElement>('input');
  const list = useTemplateRef<HTMLElement>('list');

  const results = computed(() => search(items, query.value).slice(0, 60));
  const total = computed(() => search(items, query.value).length);
  // With free text, offer the whole result set in the showroom as row 0.
  const showAll = computed(() => query.value.trim() !== '' && !find(query.value) && total.value > 0);
  const rows = computed<(CatalogItem | 'all')[]>(() =>
    showAll.value ? ['all', ...results.value] : results.value,
  );

  watch(paletteOpen, async (open) => {
    if (open) {
      query.value = '';
      active.value = 0;
      await nextTick();
      input.value?.focus();
    }
  });
  watch(query, () => (active.value = 0));

  function close() {
    paletteOpen.value = false;
  }

  function choose(row: CatalogItem | 'all' | undefined) {
    if (!row) return;
    if (row === 'all') router.push({ path: '/', query: { q: query.value.trim() } });
    else router.push(`/c/${row.id}`);
    close();
  }

  function move(delta: number) {
    if (!rows.value.length) return;
    active.value = (active.value + delta + rows.value.length) % rows.value.length;
    nextTick(() => {
      list.value?.querySelector(`[data-row="${active.value}"]`)?.scrollIntoView({ block: 'nearest' });
    });
  }

  onKeyStroke('Escape', () => paletteOpen.value && close());
</script>

<template>
  <Teleport to="body">
    <AnimatePresence>
      <motion.div
        v-if="paletteOpen"
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1 }"
        :exit="{ opacity: 0 }"
        :transition="{ duration: 0.15 }"
        class="fixed inset-0 z-[70] bg-foreground/20 backdrop-blur-[3px] dark:bg-black/50"
        @click.self="close"
      >
        <motion.div
          :initial="{ opacity: 0, y: -8, scale: 0.985 }"
          :animate="{ opacity: 1, y: 0, scale: 1 }"
          :exit="{ opacity: 0, y: -8, scale: 0.985 }"
          :transition="{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }"
          class="mx-auto mt-[12vh] flex max-h-[70vh] w-[min(640px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border border-border bg-popover shadow-[0_30px_80px_-20px_rgb(0_0_0/0.35)]"
          role="dialog"
          aria-label="Search the collection"
        >
          <div class="flex items-center gap-3 border-b border-border px-4">
            <Icon name="lucide:search" class="size-[18px] shrink-0 text-muted-foreground" />
            <input
              ref="input"
              v-model="query"
              type="text"
              placeholder="Type a name, a tag, or a number like 248"
              class="h-14 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground/80"
              aria-label="Search"
              @keydown.down.prevent="move(1)"
              @keydown.up.prevent="move(-1)"
              @keydown.enter.prevent="choose(rows[active])"
            />
            <kbd class="rounded-md border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">Esc</kbd>
          </div>

          <div ref="list" class="flex-1 overflow-y-auto p-2">
            <p v-if="!rows.length" class="px-3 py-10 text-center text-sm text-muted-foreground">
              Nothing in the collection matches “{{ query }}”.
            </p>
            <template v-for="(row, i) in rows" :key="row === 'all' ? 'all' : row.id">
              <button
                type="button"
                :data-row="i"
                :class="[
                  'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                  active === i ? 'bg-muted' : 'hover:bg-muted/60',
                ]"
                @mouseenter="active = i"
                @click="choose(row)"
              >
                <template v-if="row === 'all'">
                  <Icon name="lucide:layout-grid" class="size-4 text-brand" />
                  <span class="flex-1 text-sm">
                    Show all {{ total }} results for “{{ query.trim() }}” in the showroom
                  </span>
                  <Icon name="lucide:corner-down-left" class="size-3.5 text-muted-foreground" />
                </template>
                <template v-else>
                  <span class="w-10 shrink-0 font-mono text-xs text-muted-foreground">{{ String(row.id).padStart(3, '0') }}</span>
                  <span class="min-w-0 flex-1">
                    <span class="block truncate text-sm text-foreground">{{ row.name }}</span>
                    <span class="block truncate text-xs text-muted-foreground">{{ category(row.category)?.name }}</span>
                  </span>
                  <span v-if="row.status === 'ready'" class="label flex items-center gap-1.5 text-muted-foreground">
                    <span class="size-1.5 rounded-full bg-brand"></span>Live
                  </span>
                </template>
              </button>
            </template>
          </div>

          <div class="flex items-center gap-4 border-t border-border px-4 py-2.5 text-[11px] text-muted-foreground">
            <span class="flex items-center gap-1.5"><kbd class="font-mono">↑↓</kbd> move</span>
            <span class="flex items-center gap-1.5"><kbd class="font-mono">Enter</kbd> open</span>
            <span class="ml-auto">{{ total }} of {{ items.length }}</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  </Teleport>
</template>
