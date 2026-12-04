<script setup lang="ts">
  import SpinningCounter from '@registry/new-york/spinning-counter/SpinningCounter.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import SpinningCounter from '~/components/ui/spinning-counter/SpinningCounter.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;SpinningCounter :value=&quot;2026&quot; /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <SpinningCounter :value="2026" />
    </div>
  </ComponentDemo>
</template>
