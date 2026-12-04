<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string; reverse?: boolean; speed?: number }>(), { class: '', reverse: false, speed: 30 });
  const items = ['Design', 'Motion', 'Type', 'Colour', 'Layout', 'Texture', 'Rhythm', 'Space'];
</script>

<template>
  <div :class="cn('group relative w-full overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]', props.class)">
    <div class="flex w-max gap-4" :style="{ animationDuration: `${props.speed}s`, animationDirection: props.reverse ? 'reverse' : 'normal' }" style="animation-name: marquee; animation-timing-function: linear; animation-iteration-count: infinite;">
      <span v-for="n in 2" :key="n" class="flex gap-4">
        <span v-for="item in items" :key="item + n" class="rounded-full border border-border bg-muted/40 px-5 py-2 text-sm font-medium whitespace-nowrap">{{ item }}</span>
      </span>
    </div>
  </div>
</template>

<style scoped>
@keyframes marquee { to { transform: translateX(-50%); } }
</style>
