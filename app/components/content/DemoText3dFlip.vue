<script setup lang="ts">
  import Text3dFlip from '@registry/new-york/text-3d-flip/Text3dFlip.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import Text3dFlip from '~/components/ui/text-3d-flip/Text3dFlip.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;Text3dFlip class=&quot;text-4xl&quot; /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <Text3dFlip class="text-4xl" />
    </div>
  </ComponentDemo>
</template>
