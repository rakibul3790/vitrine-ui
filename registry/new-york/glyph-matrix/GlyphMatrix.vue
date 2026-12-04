<script setup lang="ts">
  import { onBeforeUnmount, onMounted, ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const canvas = ref<HTMLCanvasElement | null>(null);
  let raf = 0;
  onMounted(() => {
    const ctx = canvas.value!.getContext('2d')!; const W = 600; const H = 300; const cols = Math.floor(W / 16); const drops = Array.from({ length: cols }, () => Math.floor(Math.random() * 20));
    const chars = 'アイウエオカキクケコサシスセソ0123456789ABCDEF<>*+#';
    let last = 0;
    const tick = (t: number) => { if (t - last > 66) { last = t; ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(0, 0, W, H); ctx.font = '14px monospace'; drops.forEach((y, i) => { const ch = chars[Math.floor(Math.random() * chars.length)]; ctx.fillStyle = '#22d3ee'; ctx.fillText(ch, i * 16, y * 16); drops[i] = y * 16 > H && Math.random() > 0.975 ? 0 : y + 1; }); } raf = requestAnimationFrame(tick); };
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); raf = requestAnimationFrame(tick);
  });

  onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>

<template>
  <div :class="cn('relative size-full overflow-hidden bg-black', props.class)"><canvas ref="canvas" width="600" height="300" class="size-full" /></div>
</template>
