<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
</script>

<template>
  <div :class="cn('relative w-56 rounded-[2rem] border-4 border-zinc-800 bg-zinc-950 p-2 shadow-2xl', props.class)">
    <div class="mx-auto h-1.5 w-16 rounded-full bg-zinc-800" />
    <div class="mt-2 flex h-96 flex-col items-center justify-center gap-3 rounded-[1.5rem] bg-gradient-to-b from-sky-500 to-violet-600 text-white">
      <span class="text-4xl">🤖</span><p class="text-lg font-bold">My App</p><p class="px-6 text-center text-xs opacity-80">Your Android screen, in a Vitrine mockup.</p>
      <span class="rounded-full bg-white/20 px-4 py-1.5 text-xs">Get started</span>
    </div>
  </div>
</template>
