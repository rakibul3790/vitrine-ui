<script setup lang="ts">
  import { onBeforeUnmount, onMounted, ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const canvas = ref<HTMLCanvasElement | null>(null);
  let raf = 0;
  // Ellipse land masses: [cx, cy, rx, ry] in 0..1 space
  const LAND = [[0.2, 0.32, 0.13, 0.09], [0.27, 0.52, 0.06, 0.1], [0.48, 0.3, 0.05, 0.05], [0.5, 0.48, 0.07, 0.11], [0.66, 0.32, 0.14, 0.1], [0.78, 0.42, 0.09, 0.08], [0.87, 0.68, 0.05, 0.05]];
  onMounted(() => {
    const ctx = canvas.value!.getContext('2d')!; let t = 0;
    const tick = () => { const w = canvas.value!.width; const h = canvas.value!.height; ctx.clearRect(0, 0, w, h); t += 0.01; const step = 9; for (let gx = 0; gx < w; gx += step) for (let gy = 0; gy < h; gy += step) { const nx = gx / w; const ny = gy / h; const onLand = LAND.some(([cx, cy, rx, ry]) => ((nx - cx) / rx) ** 2 + ((ny - cy) / ry) ** 2 < 1); if (!onLand) continue; const pulse = 0.5 + 0.5 * Math.sin(t * 2 + nx * 9 + ny * 5); ctx.fillStyle = `rgba(34, 211, 238, ${0.35 + pulse * 0.5})`; ctx.beginPath(); ctx.arc(gx, gy, 1.6 + pulse, 0, Math.PI * 2); ctx.fill(); } raf = requestAnimationFrame(tick); };
    tick();
  });

  onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>

<template>
  <div :class="cn('relative size-full overflow-hidden bg-zinc-950', props.class)">
    <canvas ref="canvas" width="600" height="300" class="size-full" />
  </div>
</template>
