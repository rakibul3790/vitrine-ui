<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
</script>

<template>
  <div :class="cn('w-full max-w-md space-y-3', props.class)">
    <div class="flex items-center gap-3"><span class="size-10 animate-pulse rounded-full bg-muted" /><div class="flex-1 space-y-2"><div class="h-3 w-1/3 animate-pulse rounded bg-muted" /><div class="h-3 w-1/2 animate-pulse rounded bg-muted" /></div></div>
    <div class="skeleton-shimmer h-24 animate-pulse rounded-xl bg-muted" />
    <div class="h-3 w-2/3 animate-pulse rounded bg-muted" />
  </div>
</template>

<style scoped>
.skeleton-shimmer { position: relative; overflow: hidden; }
.skeleton-shimmer::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent); animation: shimmer-sweep 1.6s infinite; }
@keyframes shimmer-sweep { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
</style>
