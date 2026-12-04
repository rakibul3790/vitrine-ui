<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ text?: string; class?: string }>(), { text: 'POW!', class: '' });
</script>

<template>
  <span :class="cn('comic-text inline-block font-black tracking-tight', props.class)">{{ props.text }}</span>
</template>

<style scoped>
.comic-text { color: #facc15; -webkit-text-stroke: 2px #111827; text-shadow: 4px 4px 0 #111827, 8px 8px 0 rgba(244, 114, 182, 0.6); transform: rotate(-2deg); animation: comic-pop 2.2s ease-in-out infinite; }
@keyframes comic-pop { 0%, 100% { transform: rotate(-2deg) scale(1); } 50% { transform: rotate(-2deg) scale(1.06); } }
</style>
