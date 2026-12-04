<script setup lang="ts">
  import WarpBackground from '@registry/new-york/warp-background/WarpBackground.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import WarpBackground from '~/components/ui/warp-background/WarpBackground.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;WarpBackground class=&quot;h-72 w-full&quot; /&gt;
&lt;/template&gt;`">
    <div class="relative size-full min-h-72 overflow-hidden">
      <WarpBackground class="h-72 w-full" />
    </div>
  </ComponentDemo>
</template>
