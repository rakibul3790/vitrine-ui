<script setup lang="ts">
  import DottedMap from '@registry/new-york/dotted-map/DottedMap.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import DottedMap from '~/components/ui/dotted-map/DottedMap.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;DottedMap class=&quot;h-72 w-full&quot; /&gt;
&lt;/template&gt;`">
    <div class="relative size-full min-h-72 overflow-hidden">
      <DottedMap class="h-72 w-full" />
    </div>
  </ComponentDemo>
</template>
