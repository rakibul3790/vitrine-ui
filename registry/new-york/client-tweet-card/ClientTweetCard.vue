<script setup lang="ts">
  import { ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ name?: string; handle?: string; text?: string; class?: string }>(), { name: 'Ada Lovelace', handle: '@ada', text: 'This component library is the best thing I have used all year. The motion feels alive.', class: '' });
  const liked = ref(false); const likes = ref(128);
  function toggleLike() { liked.value = !liked.value; likes.value += liked.value ? 1 : -1; }
</script>

<template>
  <article :class="cn('w-full max-w-md rounded-2xl border border-border bg-background p-4 shadow-sm', props.class)">
    <div class="flex items-start gap-3">
      <span class="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-violet-500 text-sm font-bold text-white">AL</span>
      <div class="min-w-0">
        <p class="text-sm font-semibold">{{ props.name }} <span class="font-normal text-muted-foreground">{{ props.handle }}</span></p>
        <p class="mt-1 text-sm leading-relaxed">{{ props.text }}</p>
        <div class="mt-3 flex items-center gap-5 text-xs text-muted-foreground">
          <button class="hover:text-sky-400" @click="toggleLike">{{ liked ? '♥' : '♡' }} {{ likes }}</button>
          <span>↻ 42</span><span>💬 18</span><span>↗ Share</span>
        </div>
      </div>
    </div>
  </article>
</template>
