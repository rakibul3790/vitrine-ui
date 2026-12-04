<script setup lang="ts">
  import { onKeyStroke, useEventListener } from '@vueuse/core';

  const { catalog } = useCatalog();
  const { picks } = usePicks();
  const { sidebarOpen, toggleSidebar, paletteOpen, headerCompact: compact, wide } = useUi();
  const route = useRoute();

  // On the home page the header slims down once the hero has scrolled away,
  // and lines up with the showroom column below it. Scrolling back up
  // restores the full header.
  function measure() {
    if (route.path !== '/') {
      compact.value = false;
      return;
    }
    const hero = document.getElementById('hero');
    compact.value = hero ? hero.getBoundingClientRect().bottom <= 72 : window.scrollY > 8;
  }
  if (import.meta.client) {
    useEventListener(window, 'scroll', measure, { passive: true });
    useEventListener(window, 'resize', measure, { passive: true });
    watch(() => route.fullPath, () => nextTick(measure), { immediate: true });
  }
  const docked = computed(() => wide.value && sidebarOpen.value);
  const colorMode = useColorMode();
  const links = useAppConfig().vitrine;
  const dark = computed(() => colorMode.value === 'dark');

  onKeyStroke(['k', 'K'], (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      paletteOpen.value = !paletteOpen.value;
    }
  });
  onKeyStroke('/', (e) => {
    const el = document.activeElement as HTMLElement | null;
    if (el?.closest('input, textarea, [contenteditable]')) return;
    e.preventDefault();
    paletteOpen.value = true;
  });
  onKeyStroke(['b', 'B'], (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      toggleSidebar();
    }
  });

  // One click flips to the other theme. Where the browser supports view
  // transitions, the new theme spreads out in a circle from the click.
  type WithTransition = Document & {
    startViewTransition?: (cb: () => void | Promise<void>) => { ready: Promise<void> };
  };

  function applyTheme(mode: 'light' | 'dark') {
    colorMode.preference = mode;
    const root = document.documentElement;
    root.classList.toggle('dark', mode === 'dark');
    root.classList.toggle('light', mode === 'light');
  }

  async function toggleTheme(e: MouseEvent) {
    const next = dark.value ? 'light' : 'dark';
    const doc = document as WithTransition;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!doc.startViewTransition || reduce) return applyTheme(next);

    const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX || box.left + box.width / 2;
    const y = e.clientY || box.top + box.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const t = doc.startViewTransition(async () => {
      applyTheme(next);
      await nextTick();
    });
    await t.ready;
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 700, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' },
    );
  }
</script>

<template>
  <header
    :class="[
      'sticky top-0 z-40 h-[var(--header-h)] border-b bg-background/80 backdrop-blur-xl backdrop-saturate-150 transition-[height,border-color] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]',
      compact ? 'border-transparent' : 'border-border/80',
    ]"
  >
    <div
      class="h-full transition-[padding] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]"
      :style="{ paddingLeft: compact && docked ? '288px' : '0px' }"
    >
    <div
      :class="[
        'mx-auto flex h-full items-center gap-3 transition-[max-width,padding] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]',
        compact ? 'max-w-[1400px] px-5 sm:px-8' : 'max-w-full px-3 sm:px-5',
      ]"
    >
      <!-- Index toggle + brand -->
      <div class="flex shrink-0 items-center gap-2.5">
        <button
          type="button"
          :class="[
            'grid size-9 place-items-center rounded-full border transition',
            sidebarOpen
              ? 'border-border bg-muted text-foreground'
              : 'border-border text-muted-foreground hover:border-foreground/25 hover:text-foreground',
          ]"
          :aria-label="sidebarOpen ? 'Close the index' : 'Open the index'"
          :aria-expanded="sidebarOpen"
          title="Index (Ctrl B)"
          @click="toggleSidebar"
        >
          <Icon :name="sidebarOpen ? 'lucide:panel-left-close' : 'lucide:panel-left-open'" class="size-[17px]" />
        </button>
        <NuxtLink
          to="/"
          :class="['flex origin-left items-center rounded-md py-1 pr-1 transition-transform duration-500', compact ? 'scale-[0.9]' : '']"
          aria-label="Vitrine home"
        >
          <VitrineLogo />
        </NuxtLink>
      </div>

      <!-- Search -->
      <div class="flex min-w-0 flex-1 justify-center px-1 sm:px-4">
        <button
          type="button"
          :class="['group flex w-full items-center transition-[height,max-width,border-color,background-color,color] duration-500', compact ? 'h-9 max-w-[440px]' : 'h-10 max-w-[520px]']"
          class="gap-3 rounded-full border border-border bg-card/70 pr-1.5 pl-4 text-left text-sm text-muted-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.04),0_1px_2px_rgb(0_0_0/0.04)] hover:border-foreground/25 hover:bg-card hover:text-foreground"
          aria-label="Search the collection"
          @click="paletteOpen = true"
        >
          <Icon name="lucide:search" class="size-4 shrink-0" />
          <span class="flex-1 truncate">
            <span class="hidden md:inline">Search {{ catalog.total }} exhibits by name or number</span>
            <span class="md:hidden">Search</span>
          </span>
          <span class="hidden items-center gap-1 sm:flex">
            <kbd class="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10px] leading-4 text-muted-foreground">Ctrl</kbd>
            <kbd class="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10px] leading-4 text-muted-foreground">K</kbd>
          </span>
        </button>
      </div>

      <!-- Right -->
      <nav class="flex shrink-0 items-center gap-2" aria-label="Site">
        <a
          v-if="links.github"
          :href="links.github"
          target="_blank"
          rel="noopener"
          class="hidden size-9 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground sm:grid"
          aria-label="GitHub"
          title="GitHub"
        >
          <Icon name="simple-icons:github" class="size-[17px]" />
        </a>

        <!-- Theme switch: one button, flips to the other mode -->
        <button
          type="button"
          class="group relative hidden h-9 w-[64px] items-center rounded-full border border-border p-[3px] transition-colors hover:border-foreground/30 sm:flex"
          role="switch"
          :aria-checked="dark"
          :aria-label="dark ? 'Switch to light mode' : 'Switch to dark mode'"
          :title="dark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleTheme"
        >
          <span
            :class="[
              'absolute top-[3px] left-[3px] size-[28px] rounded-full bg-foreground shadow-sm transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-active:scale-90',
              dark ? 'translate-x-[28px]' : 'translate-x-0',
            ]"
            aria-hidden="true"
          ></span>
          <span
            :class="[
              'relative z-10 grid size-[28px] place-items-center rounded-full transition-[color,transform] duration-500 ease-[cubic-bezier(.34,1.56,.64,1)]',
              !dark ? 'rotate-0 text-background' : '-rotate-90 text-muted-foreground group-hover:text-foreground',
            ]"
            aria-hidden="true"
          >
            <Icon name="lucide:sun" class="size-[15px]" />
          </span>
          <span
            :class="[
              'relative z-10 grid size-[28px] place-items-center rounded-full transition-[color,transform] duration-500 ease-[cubic-bezier(.34,1.56,.64,1)]',
              dark ? 'rotate-0 text-background' : 'rotate-90 text-muted-foreground group-hover:text-foreground',
            ]"
            aria-hidden="true"
          >
            <Icon name="lucide:moon" class="size-[15px]" />
          </span>
        </button>
        <button
          type="button"
          class="grid size-9 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground sm:hidden"
          :aria-label="dark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleTheme"
        >
          <Icon :name="dark ? 'lucide:sun' : 'lucide:moon'" class="size-[17px]" />
        </button>

        <!-- Picks -->
        <NuxtLink
          to="/picks"
          class="flex h-9 items-center gap-2 rounded-full bg-foreground pr-1.5 pl-3.5 text-[13px] font-medium text-background transition hover:opacity-90 active:scale-[0.98] max-sm:pr-2.5 max-sm:pl-2.5"
        >
          <Icon name="lucide:bookmark" class="size-4" />
          <span class="hidden sm:inline">Picks</span>
          <span
            :class="[
              'grid min-w-6 place-items-center rounded-full px-1.5 font-mono text-[10.5px] leading-6',
              picks.length ? 'bg-brand text-brand-ink' : 'bg-background/15 text-background/70',
              'max-sm:hidden',
            ]"
          >
            {{ picks.length }}
          </span>
        </NuxtLink>
      </nav>
    </div>
    </div>
  </header>
</template>
