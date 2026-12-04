<script setup lang="ts">
  import { ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const ripples = ref<{ id: number; x: number; y: number }[]>([]); let id = 0;
  function onClick(e: MouseEvent) { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); const nid = ++id; ripples.value.push({ id: nid, x: e.clientX - r.left, y: e.clientY - r.top }); setTimeout(() => { ripples.value = ripples.value.filter((x) => x.id !== nid); }, 650); }
</script>

<template>
  <button :class="cn('relative inline-flex h-11 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-sky-500 px-6 text-sm font-semibold text-white hover:bg-sky-600', props.class)" @click="onClick"><slot>Ripple Button</slot><span v-for="r in ripples" :key="r.id" class="ripple pointer-events-none absolute size-4 rounded-full bg-white/60" :style="{ left: r.x - 8 + 'px', top: r.y - 8 + 'px' }" /></button>
</template>

<style scoped>
.ripple { animation: ripple-out 0.65s ease-out forwards; }
@keyframes ripple-out { to { transform: scale(12); opacity: 0; } }
</style>
