<script setup lang="ts">
  import AnimatedBeam from '@registry/new-york/animated-beam/AnimatedBeam.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import AnimatedBeam from '~/components/ui/animated-beam/AnimatedBeam.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;AnimatedBeam class=&quot;h-56 w-full&quot; /&gt;
&lt;/template&gt;`">
    <div class="relative size-full min-h-64 overflow-hidden">
      <AnimatedBeam class="h-56 w-full" />
    </div>
  </ComponentDemo>
</template>
