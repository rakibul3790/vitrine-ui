<script setup lang="ts">
  import Terminal from '@registry/new-york/terminal/Terminal.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import Terminal from '~/components/ui/terminal/Terminal.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;Terminal /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <Terminal />
    </div>
  </ComponentDemo>
</template>
