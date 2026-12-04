<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
</script>

<template>
  <div :class="cn('relative flex size-full items-center justify-center', props.class)">
    <svg class="absolute inset-0 size-full" viewBox="0 0 400 220" fill="none" aria-hidden="true">
      <path d="M70 110 C 150 40, 250 40, 330 110" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.5" />
      <path d="M70 110 C 150 180, 250 180, 330 110" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.5" />
      <path d="M70 110 C 150 40, 250 40, 330 110" stroke="url(#beam)" stroke-width="2" stroke-linecap="round" class="beam-a" />
      <path d="M70 110 C 150 180, 250 180, 330 110" stroke="url(#beam)" stroke-width="2" stroke-linecap="round" class="beam-b" />
      <defs><linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#22d3ee" stop-opacity="0" /><stop offset="50%" stop-color="#22d3ee" /><stop offset="100%" stop-color="#a78bfa" stop-opacity="0" /></linearGradient></defs>
    </svg>
    <div class="relative z-10 flex w-full items-center justify-between px-6">
      <span class="grid size-14 place-items-center rounded-full border border-border bg-background text-2xl shadow-lg">◐</span>
      <span class="grid size-14 place-items-center rounded-full border border-border bg-background text-2xl shadow-lg">⬡</span>
    </div>
  </div>
</template>

<style scoped>
.beam-a { stroke-dasharray: 60 260; animation: beam 2.4s linear infinite; }
.beam-b { stroke-dasharray: 60 260; animation: beam 2.4s linear infinite reverse; }
@keyframes beam { to { stroke-dashoffset: -320; } }
</style>
