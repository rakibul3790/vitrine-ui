<script setup lang="ts">
  import Iphone from '@registry/new-york/iphone/Iphone.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import Iphone from '~/components/ui/iphone/Iphone.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;Iphone /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <Iphone />
    </div>
  </ComponentDemo>
</template>
