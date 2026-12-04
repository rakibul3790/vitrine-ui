<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
</script>

<template>
  <div :class="cn('relative size-full overflow-hidden bg-zinc-950', props.class)">
    <div class="warp-blob absolute -left-10 top-10 size-72 rounded-full bg-violet-600/50 blur-3xl" />
    <div class="warp-blob2 absolute bottom-0 right-0 size-80 rounded-full bg-sky-500/50 blur-3xl" />
    <div class="warp-blob3 absolute left-1/3 top-1/2 size-56 rounded-full bg-pink-500/40 blur-3xl" />
    <div class="relative z-10 flex size-full items-center justify-center"><slot><p class="text-xl font-bold text-white">Warped light, soft edges</p></slot></div>
  </div>
</template>

<style scoped>
.warp-blob { animation: warp-a 9s ease-in-out infinite alternate; }
.warp-blob2 { animation: warp-b 11s ease-in-out infinite alternate; }
.warp-blob3 { animation: warp-c 7s ease-in-out infinite alternate; }
@keyframes warp-a { to { transform: translate(90px, 60px) scale(1.3); } }
@keyframes warp-b { to { transform: translate(-70px, -50px) scale(0.8); } }
@keyframes warp-c { to { transform: translate(50px, -70px) scale(1.4); } }
</style>
