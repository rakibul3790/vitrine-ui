<script setup lang="ts">
  import { ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const open = ref(false);
</script>

<template>
  <div :class="cn('w-full max-w-lg', props.class)">
    <button class="group relative block w-full overflow-hidden rounded-2xl border border-border" @click="open = true" aria-label="Play video">
      <span class="flex h-48 items-center justify-center bg-gradient-to-br from-violet-600 via-sky-500 to-emerald-400 text-4xl font-black text-white">▶ Watch the film</span>
      <span class="absolute inset-0 grid place-items-center"><span class="grid size-14 place-items-center rounded-full bg-white/90 text-xl text-zinc-900 shadow-xl transition group-hover:scale-110">▶</span></span>
    </button>
    <div v-if="open" class="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4" @click.self="open = false">
      <div class="w-full max-w-2xl rounded-2xl border border-border bg-zinc-950 p-4">
        <div class="flex items-center justify-between text-white"><span class="text-sm font-semibold">Hero video</span><button class="rounded px-2 py-1 hover:bg-zinc-800" @click="open = false">✕ Close</button></div>
        <div class="mt-3 flex h-64 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-sky-500 to-emerald-400 text-2xl font-black text-white">▶ Playing…</div>
      </div>
    </div>
  </div>
</template>
