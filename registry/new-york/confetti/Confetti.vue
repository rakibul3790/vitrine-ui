<script setup lang="ts">
  import { onBeforeUnmount, onMounted, ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const canvas = ref<HTMLCanvasElement | null>(null);
  let raf = 0; const pieces: { x: number; y: number; vx: number; vy: number; s: number; c: string; r: number }[] = [];
  const COLORS = ['#f472b6', '#22d3ee', '#facc15', '#34d399', '#a78bfa', '#fb923c'];
  function burst() {
    if (!canvas.value) return; const w = canvas.value.width; const h = canvas.value.height;
    for (let i = 0; i < 90; i++) pieces.push({ x: w / 2, y: h / 2, vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 11 - 2, s: Math.random() * 7 + 3, c: COLORS[i % COLORS.length], r: Math.random() * Math.PI });
  }
  onMounted(() => {
    const ctx = canvas.value!.getContext('2d')!; burst();
    const tick = () => { const w = canvas.value!.width; const h = canvas.value!.height; ctx.clearRect(0, 0, w, h); for (const p of pieces) { p.vy += 0.28; p.x += p.vx; p.y += p.vy; p.r += 0.08; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); ctx.restore(); } raf = requestAnimationFrame(tick); };
    tick();
  });

  onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>

<template>
  <div :class="cn('relative h-56 w-full overflow-hidden rounded-xl border border-border bg-muted/30', props.class)" @click="burst">
    <canvas ref="canvas" width="600" height="220" class="size-full" />
    <p class="pointer-events-none absolute inset-x-0 bottom-3 text-center text-xs text-muted-foreground">Click anywhere to fire confetti</p>
  </div>
</template>
