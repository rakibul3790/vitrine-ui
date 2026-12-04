<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ text?: string; class?: string }>(), { text: 'Sparkles', class: '' });
  const sparks = [{ l: 8, t: 10, d: 0 }, { l: 88, t: 6, d: 0.5 }, { l: 96, t: 55, d: 1 }, { l: 2, t: 60, d: 1.4 }, { l: 55, t: -6, d: 0.8 }, { l: 30, t: 85, d: 0.3 }];
</script>

<template>
  <span :class="cn('relative inline-block font-bold', props.class)">{{ props.text }}<span v-for="(s, i) in sparks" :key="i" class="sparkle absolute text-yellow-400" :style="{ left: s.l + '%', top: s.t + '%', animationDelay: s.d + 's' }">✦</span></span>
</template>

<style scoped>
.sparkle { animation: twinkle 1.8s ease-in-out infinite; font-size: 0.5em; }
@keyframes twinkle { 0%, 100% { opacity: 0.15; transform: scale(0.6) rotate(0deg); } 50% { opacity: 1; transform: scale(1.2) rotate(45deg); } }
</style>
