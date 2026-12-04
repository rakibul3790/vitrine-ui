<script setup lang="ts">
  import { AnimatePresence, motion } from 'motion-v';
  import { onClickOutside } from '@vueuse/core';

  const { items, remove, clear, copyAll, copied } = usePicks();
  const route = useRoute();
  const open = ref(false);
  const root = useTemplateRef<HTMLElement>('root');
  onClickOutside(root, () => (open.value = false));

  const MAX_CHIPS = 4;
  const shown = computed(() => items.value.slice(0, MAX_CHIPS));
  const extra = computed(() => Math.max(0, items.value.length - MAX_CHIPS));
  const visible = computed(() => items.value.length > 0 && route.path !== '/picks');
  watch(visible, (v) => !v && (open.value = false));
</script>

<template>
  <AnimatePresence>
    <motion.div
      v-if="visible"
      ref="root"
      :initial="{ opacity: 0, y: 24, x: '-50%' }"
      :animate="{ opacity: 1, y: 0, x: '-50%' }"
      :exit="{ opacity: 0, y: 24, x: '-50%' }"
      :transition="{ type: 'spring', stiffness: 380, damping: 32 }"
      class="fixed bottom-5 left-1/2 z-50 w-[min(640px,calc(100vw-24px))]"
    >
      <!-- Expanded list -->
      <AnimatePresence>
        <motion.div
          v-if="open"
          :initial="{ opacity: 0, y: 8, scale: 0.98 }"
          :animate="{ opacity: 1, y: 0, scale: 1 }"
          :exit="{ opacity: 0, y: 8, scale: 0.98 }"
          :transition="{ duration: 0.18 }"
          class="mb-2 max-h-[50vh] overflow-y-auto rounded-2xl border border-border bg-popover/90 p-2 shadow-2xl backdrop-blur-2xl"
        >
          <div class="flex items-center justify-between px-2 pt-1 pb-2">
            <p class="text-xs text-muted-foreground">{{ items.length }} picked</p>
            <div class="flex gap-3 text-xs">
              <NuxtLink to="/picks" class="text-muted-foreground hover:text-foreground" @click="open = false">
                Open picks page
              </NuxtLink>
              <button type="button" class="text-muted-foreground hover:text-destructive" @click="clear">
                Clear all
              </button>
            </div>
          </div>
          <ul>
            <li
              v-for="c in items"
              :key="c.id"
              class="flex items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-muted/60"
            >
              <span class="w-11 shrink-0 font-mono text-xs text-muted-foreground">{{ c.code }}</span>
              <NuxtLink :to="`/c/${c.id}`" class="min-w-0 flex-1 truncate text-sm hover:underline" @click="open = false">
                {{ c.name }}
              </NuxtLink>
              <button
                type="button"
                class="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                :aria-label="`Remove ${c.code}`"
                @click="remove(c.id)"
              >
                <Icon name="lucide:x" class="size-3.5" />
              </button>
            </li>
          </ul>
        </motion.div>
      </AnimatePresence>

      <!-- Dock bar -->
      <div
        class="flex items-center gap-2 rounded-full border border-border bg-popover/90 p-1.5 pl-2 shadow-[0_20px_60px_-15px_rgb(0_0_0/0.5)] backdrop-blur-2xl"
      >
        <button
          type="button"
          class="flex shrink-0 items-center gap-2 rounded-full px-2.5 py-1.5 text-sm font-medium transition hover:bg-muted"
          :aria-expanded="open"
          @click="open = !open"
        >
          <Icon name="lucide:bookmark" class="size-4 text-brand" />
          Picks
          <span class="grid min-w-5 place-items-center rounded-full bg-foreground px-1 font-mono text-[10px] leading-5 text-background">
            {{ items.length }}
          </span>
          <Icon name="lucide:chevron-up" :class="['size-3.5 text-muted-foreground transition', open ? 'rotate-180' : '']" />
        </button>

        <div class="hide-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
          <NuxtLink
            v-for="c in shown"
            :key="c.id"
            :to="`/c/${c.id}`"
            class="shrink-0 rounded-full border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition hover:border-foreground/40 hover:text-foreground"
            :title="c.name"
          >
            {{ c.code }}
          </NuxtLink>
          <span v-if="extra" class="shrink-0 px-1 font-mono text-[11px] text-muted-foreground">+{{ extra }}</span>
        </div>

        <button
          type="button"
          class="flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-medium text-background transition hover:opacity-90 active:scale-[0.98]"
          title="Copies one prompt for ChatGPT, Claude, Gemini or any other AI"
          @click="copyAll()"
        >
          <Icon :name="copied ? 'lucide:check' : 'lucide:copy'" class="size-4" />
          <span class="hidden sm:inline">{{ copied ? 'Copied' : 'Copy prompt' }}</span>
          <span class="sm:hidden">{{ copied ? 'Copied' : 'Copy' }}</span>
        </button>
      </div>
    </motion.div>
  </AnimatePresence>
</template>
