<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const inner = ['✦', '◆', '●']; const outer = ['⬡', '◐', '✧', '▲'];
</script>

<template>
  <div :class="cn('relative grid size-72 place-items-center', props.class)">
    <span class="absolute size-40 rounded-full border border-border/60" />
    <span class="absolute size-64 rounded-full border border-border/40" />
    <span class="absolute z-10 grid size-16 place-items-center rounded-full border border-border bg-background text-2xl shadow-lg">◎</span>
    <div class="orbit-a absolute size-40"><span v-for="(s, i) in inner" :key="s" class="absolute grid size-9 place-items-center rounded-full bg-muted text-sm shadow" :style="{ left: '50%', top: '50%', transform: `rotate(${i * 120}deg) translateX(80px) rotate(${-i * 120}deg)` }">{{ s }}</span></div>
    <div class="orbit-b absolute size-64"><span v-for="(s, i) in outer" :key="s" class="absolute grid size-9 place-items-center rounded-full bg-muted text-sm shadow" :style="{ left: '50%', top: '50%', transform: `rotate(${i * 90}deg) translateX(128px) rotate(${-i * 90}deg)` }">{{ s }}</span></div>
  </div>
</template>

<style scoped>
.orbit-a { animation: spin 10s linear infinite; }
.orbit-b { animation: spin 16s linear infinite reverse; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
