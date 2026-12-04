<script setup lang="ts">
  import { AnimatePresence, motion } from 'motion-v';

  const { wide, sidebarOpen, closeDrawer, headerCompact } = useUi();
</script>

<template>
  <div
    class="relative min-h-dvh bg-background text-foreground"
    :style="{ '--header-h': headerCompact ? '56px' : '64px' }"
  >
    <SiteHeader />

    <div class="flex">
      <!-- Docked index on wide screens -->
      <aside
        v-if="wide && sidebarOpen"
        class="sticky top-[var(--header-h)] h-[calc(100dvh-var(--header-h))] w-[288px] shrink-0 border-r border-border transition-[top,height] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]"
        aria-label="Index"
      >
        <SideMenu />
      </aside>

      <div class="min-w-0 flex-1">
        <NuxtPage />
      </div>
    </div>

    <!-- Drawer on narrow screens -->
    <AnimatePresence>
      <motion.div
        v-if="!wide && sidebarOpen"
        key="scrim"
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1 }"
        :exit="{ opacity: 0 }"
        class="fixed inset-0 z-[60] bg-foreground/25 backdrop-blur-[2px] dark:bg-black/50"
        @click="closeDrawer"
      />
      <motion.aside
        v-if="!wide && sidebarOpen"
        key="drawer"
        :initial="{ x: '-100%' }"
        :animate="{ x: 0 }"
        :exit="{ x: '-100%' }"
        :transition="{ type: 'spring', stiffness: 420, damping: 40 }"
        class="fixed inset-y-0 left-0 z-[60] w-[min(320px,86vw)] border-r border-border shadow-2xl"
        aria-label="Index"
      >
        <SideMenu />
      </motion.aside>
    </AnimatePresence>

    <PicksDock />
    <SearchPalette />
  </div>
</template>
