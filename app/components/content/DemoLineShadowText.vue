<script setup lang="ts">
  import LineShadowText from '@registry/new-york/line-shadow-text/LineShadowText.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import LineShadowText from '~/components/ui/line-shadow-text/LineShadowText.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;LineShadowText text=&quot;Shadow&quot; class=&quot;text-6xl&quot; /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <LineShadowText text="Shadow" class="text-6xl" />
    </div>
  </ComponentDemo>
</template>
