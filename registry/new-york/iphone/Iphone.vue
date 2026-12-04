<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
</script>

<template>
  <div :class="cn('relative w-56 rounded-[2.8rem] border-[10px] border-zinc-900 bg-zinc-950 p-1 shadow-2xl', props.class)">
    <div class="absolute left-1/2 top-2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-zinc-900" />
    <div class="flex h-96 flex-col items-center justify-center gap-3 overflow-hidden rounded-[2rem] bg-gradient-to-b from-zinc-900 via-violet-900 to-sky-800 text-white">
      <span class="text-4xl">🍎</span><p class="text-lg font-bold">My App</p><p class="px-6 text-center text-xs opacity-80">Your iPhone screen, in a Vitrine mockup.</p>
      <span class="rounded-full bg-white/20 px-4 py-1.5 text-xs">Get started</span>
    </div>
  </div>
</template>
