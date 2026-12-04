<script setup lang="ts">
  // The mark: a display case with one exhibit resting on its plinth, and a
  // glint on the glass. The exhibit carries the accent colour.
  withDefaults(defineProps<{ wordmark?: boolean; size?: number }>(), {
    wordmark: true,
    size: 26,
  });
</script>

<template>
  <span class="inline-flex items-center gap-2.5">
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      class="shrink-0 text-foreground"
    >
      <rect x="3.75" y="2.75" width="20.5" height="22.5" rx="3.25" stroke="currentColor" stroke-width="1.5" />
      <path d="M3.75 19.5h20.5" stroke="currentColor" stroke-width="1.5" />
      <path d="M7.5 9.25 10.25 6.5M7.5 12.5l6-6" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" opacity="0.45" />
      <circle cx="14" cy="15" r="3.75" fill="var(--brand)" />
    </svg>
    <span
      v-if="wordmark"
      class="font-serif text-[23px] leading-none tracking-[-0.01em] text-foreground"
    >
      Vitrine
    </span>
  </span>
</template>
