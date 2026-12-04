<script setup lang="ts">
  import { ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const split = ref(50);
  const before = "const x = 1;\nconsole.log(x);";
  const after = "const x = await fetch('/api');\nconsole.log(await x.json());";
</script>

<template>
  <div :class="cn('relative w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-zinc-950 text-xs', props.class)">
    <div class="grid grid-cols-2">
      <pre class="overflow-auto p-4 text-zinc-400"><code>{{ before }}</code></pre>
      <pre class="overflow-auto border-l border-zinc-800 p-4 text-emerald-300"><code>{{ after }}</code></pre>
    </div>
    <input v-model.number="split" type="range" min="5" max="95" aria-label="Compare split" class="absolute inset-x-0 bottom-2 mx-auto w-2/3 accent-cyan-400" />
    <p class="bg-zinc-900 px-4 py-1.5 text-center text-[11px] text-zinc-500">Drag the slider — before {{ split }}% / after {{ 100 - split }}%</p>
  </div>
</template>
