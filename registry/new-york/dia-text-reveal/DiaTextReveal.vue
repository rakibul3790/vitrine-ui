<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ text?: string; class?: string }>(), { text: 'Reveal', class: '' });
</script>

<template>
  <span :class="cn('dia-reveal relative inline-block overflow-hidden font-bold', props.class)"><span class="dia-mask inline-block">{{ props.text }}</span></span>
</template>

<style scoped>
.dia-mask { clip-path: polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%); animation: dia-open 2.6s ease-in-out infinite; }
@keyframes dia-open { 0% { clip-path: polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%); } 45%, 75% { clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%); } 100% { clip-path: polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%); } }
</style>
