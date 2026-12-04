<script setup lang="ts">
  import { computed } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const icons = ['Vue', 'React', 'TS', 'CSS', 'HTML', 'Node', 'Vite', 'Git', 'Figma', 'Motion', 'Tailwind', 'Nuxt'];
  const placed = computed(() => icons.map((label, i) => { const y = 1 - (i / (icons.length - 1)) * 2; const r = Math.sqrt(Math.max(0, 1 - y * y)); const th = i * 2.39996; return { label, transform: `translate(-50%, -50%) rotateY(${th}rad) translateX(${r * 110}px) translateY(${y * 110}px)` }; }));
</script>

<template>
  <div :class="cn('relative grid size-64 place-items-center overflow-hidden', props.class)" style="perspective: 600px;">
    <div class="cloud relative size-56" style="transform-style: preserve-3d;">
      <span v-for="p in placed" :key="p.label" class="absolute left-1/2 top-1/2 rounded-full border border-border bg-background px-3 py-1 text-xs font-bold shadow" :style="{ transform: p.transform }">{{ p.label }}</span>
    </div>
  </div>
</template>

<style scoped>
.cloud { animation: cloud-spin 18s linear infinite; }
@keyframes cloud-spin { from { transform: rotateY(0deg); } to { transform: rotateY(360deg); } }
</style>
