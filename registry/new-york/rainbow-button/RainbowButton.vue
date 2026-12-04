<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
</script>

<template>
  <button :class="cn('rainbow-btn relative inline-flex h-11 cursor-pointer items-center justify-center rounded-full px-6 text-sm font-semibold text-white', props.class)"><slot>Rainbow Button</slot></button>
</template>

<style scoped>
.rainbow-btn { background: linear-gradient(#111827, #111827) padding-box, linear-gradient(90deg, #f472b6, #facc15, #34d399, #22d3ee, #a78bfa, #f472b6) border-box; background-size: 100% 100%, 300% 100%; border: 2px solid transparent; animation: rainbow-flow 4s linear infinite; }
@keyframes rainbow-flow { to { background-position: 0 0, 300% 0; } }
</style>
