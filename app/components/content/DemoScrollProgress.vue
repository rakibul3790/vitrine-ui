<script setup lang="ts">
  import ScrollProgress from '@registry/new-york/scroll-progress/ScrollProgress.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import ScrollProgress from '~/components/ui/scroll-progress/ScrollProgress.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;ScrollProgress /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <ScrollProgress />
    </div>
  </ComponentDemo>
</template>
