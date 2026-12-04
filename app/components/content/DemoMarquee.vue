<script setup lang="ts">
  import Marquee from '@registry/new-york/marquee/Marquee.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import Marquee from '~/components/ui/marquee/Marquee.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;Marquee /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <Marquee />
    </div>
  </ComponentDemo>
</template>
