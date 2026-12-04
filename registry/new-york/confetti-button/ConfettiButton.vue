<script setup lang="ts">
  import { ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const pieces = ref<{ id: number; x: number; y: number; c: string }[]>([]); let id = 0;
  const COLORS = ['#f472b6', '#22d3ee', '#facc15', '#34d399', '#a78bfa'];
  function fire() { const nid = ++id; const batch = Array.from({ length: 24 }, (_, i) => ({ id: nid * 100 + i, x: (Math.random() - 0.5) * 180, y: -40 - Math.random() * 80, c: COLORS[i % COLORS.length] })); pieces.value.push(...batch); setTimeout(() => { pieces.value = pieces.value.filter((p) => !batch.some((b) => b.id === p.id)); }, 1100); }
</script>

<template>
  <button :class="cn('relative inline-flex h-11 cursor-pointer items-center justify-center overflow-visible rounded-lg bg-gradient-to-r from-pink-500 to-violet-500 px-6 text-sm font-semibold text-white shadow-lg', props.class)" @click="fire">🎉 Celebrate<span v-for="p in pieces" :key="p.id" class="confetti-piece pointer-events-none absolute left-1/2 top-0 size-2 rounded-sm" :style="{ backgroundColor: p.c, '--dx': p.x + 'px', '--dy': p.y + 'px' }" /></button>
</template>

<style scoped>
.confetti-piece { animation: confetti-fly 1s ease-out forwards; }
@keyframes confetti-fly { to { transform: translate(var(--dx), var(--dy)) rotate(540deg); opacity: 0; } }
</style>
