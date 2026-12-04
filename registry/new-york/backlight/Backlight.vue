<script setup lang="ts">
  import { ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string; color?: string }>(), { class: '', color: '#7c3aed' });
  const x = ref(50); const y = ref(50);
  function onMove(e: MouseEvent) { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); x.value = ((e.clientX - r.left) / r.width) * 100; y.value = ((e.clientY - r.top) / r.height) * 100; }
</script>

<template>
  <div :class="cn('relative overflow-hidden rounded-2xl', props.class)" @mousemove="onMove">
    <div class="pointer-events-none absolute inset-0 transition-opacity" :style="{ background: `radial-gradient(240px circle at ${x}% ${y}%, ${props.color}66, transparent 70%)` }" />
    <div class="relative m-6 flex h-40 items-center justify-center rounded-xl border border-border bg-background/80 text-lg font-semibold">Move your cursor — the light follows</div>
  </div>
</template>
