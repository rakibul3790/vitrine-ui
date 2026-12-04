<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const colorMode = useColorMode();
  function toggle() { colorMode.value = colorMode.value === 'dark' ? 'light' : 'dark'; }
</script>

<template>
  <button :class="cn('toggler relative grid size-12 cursor-pointer place-items-center overflow-hidden rounded-full border border-border bg-background text-xl shadow', props.class)" :aria-label="colorMode.value === 'dark' ? 'Switch to light' : 'Switch to dark'" @click="toggle">
    <span :key="colorMode.value" class="toggler-icon inline-block">{{ colorMode.value === 'dark' ? '🌙' : '☀️' }}</span>
  </button>
</template>

<style scoped>
.toggler-icon { animation: toggler-spin 0.5s ease both; }
@keyframes toggler-spin { from { transform: rotate(-120deg) scale(0.4); opacity: 0; } to { transform: rotate(0deg) scale(1); opacity: 1; } }
</style>
