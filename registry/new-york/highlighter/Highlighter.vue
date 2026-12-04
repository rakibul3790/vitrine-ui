<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ text?: string; color?: string; class?: string }>(), { text: 'highlighted', color: '#facc15', class: '' });
</script>

<template>
  <span :class="cn('relative inline-block whitespace-nowrap', props.class)">
    <span class="hl absolute inset-x-0 bottom-0 h-[45%]" :style="{ backgroundColor: props.color, opacity: 0.55 }" />
    <span class="relative">{{ props.text }}</span>
  </span>
</template>

<style scoped>
.hl { transform-origin: left; animation: hl-sweep 2.4s ease-in-out infinite; }
@keyframes hl-sweep { 0% { transform: scaleX(0); } 55% { transform: scaleX(1); } 100% { transform: scaleX(1); } }
</style>
