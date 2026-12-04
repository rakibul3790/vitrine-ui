<script setup lang="ts">
  import CodeComparison from '@registry/new-york/code-comparison/CodeComparison.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import CodeComparison from '~/components/ui/code-comparison/CodeComparison.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;CodeComparison /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <CodeComparison />
    </div>
  </ComponentDemo>
</template>
