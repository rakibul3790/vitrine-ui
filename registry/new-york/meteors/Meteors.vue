<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const meteors = Array.from({ length: 12 }, (_, i) => ({ left: (i * 83) % 100, top: (i * 37) % 40, delay: (i % 6) * 0.9, dur: 3 + (i % 4) }));
</script>

<template>
  <div :class="cn('relative size-full overflow-hidden bg-zinc-950', props.class)">
    <span v-for="(m, i) in meteors" :key="i" class="meteor absolute h-px w-24 bg-gradient-to-r from-white to-transparent" :style="{ left: m.left + '%', top: m.top + '%', animationDelay: m.delay + 's', animationDuration: m.dur + 's' }" />
    <slot />
  </div>
</template>

<style scoped>
.meteor { transform: rotate(-45deg); animation: meteor-fall 4s linear infinite; opacity: 0; }
@keyframes meteor-fall { 0% { opacity: 0; transform: rotate(-45deg) translateX(0); } 10% { opacity: 1; } 60% { opacity: 1; } 100% { opacity: 0; transform: rotate(-45deg) translateX(-320px); } }
</style>
