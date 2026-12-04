<script setup lang="ts">
  import OrbitingCircles from '@registry/new-york/orbiting-circles/OrbitingCircles.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import OrbitingCircles from '~/components/ui/orbiting-circles/OrbitingCircles.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;OrbitingCircles /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <OrbitingCircles />
    </div>
  </ComponentDemo>
</template>
