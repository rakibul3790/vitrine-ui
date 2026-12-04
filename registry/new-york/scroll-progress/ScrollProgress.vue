<script setup lang="ts">
  import { ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const pct = ref(0);
  function onScroll(e: Event) { const el = e.target as HTMLElement; pct.value = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight) * 100; }
</script>

<template>
  <div :class="cn('w-full max-w-md overflow-hidden rounded-xl border border-border', props.class)">
    <div class="h-1.5 w-full bg-muted"><div class="h-full bg-gradient-to-r from-sky-400 to-violet-500 transition-[width] duration-100" :style="{ width: pct + '%' }" /></div>
    <div class="h-40 overflow-y-auto p-4 text-sm leading-relaxed" @scroll="onScroll">
      <p v-for="i in 6" :key="i" class="mb-3">Scroll this box — the bar above fills as you go. Paragraph {{ i }} of a long article about motion, colour and the small details that make an interface feel alive.</p>
    </div>
    <p class="border-t border-border px-4 py-2 text-center text-xs text-muted-foreground">{{ Math.round(pct) }}% read</p>
  </div>
</template>
