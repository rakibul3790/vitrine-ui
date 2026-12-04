<script setup lang="ts">
  import { onMounted, ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const data = [42, 68, 35, 80, 55, 92, 61];
  const grown = ref(false);
  onMounted(() => { requestAnimationFrame(() => { grown.value = true; }); });
</script>

<template>
  <div :class="cn('flex h-48 w-full max-w-md items-end gap-3 rounded-xl border border-border bg-background p-4', props.class)">
    <div v-for="(v, i) in data" :key="i" class="group relative flex-1">
      <div class="bar w-full rounded-t-md bg-gradient-to-t from-sky-500 to-violet-400 transition-all duration-700 ease-out" :style="{ height: grown ? v * 1.6 + 'px' : '0px' }" />
      <span class="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-semibold opacity-0 transition group-hover:opacity-100">{{ v }}</span>
      <p class="mt-2 text-center text-[10px] text-muted-foreground">D{{ i + 1 }}</p>
    </div>
  </div>
</template>
