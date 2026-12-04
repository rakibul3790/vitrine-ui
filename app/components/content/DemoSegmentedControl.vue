<script setup lang="ts">
  import SegmentedControl from '@registry/new-york/segmented-control/SegmentedControl.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import SegmentedControl from '~/components/ui/segmented-control/SegmentedControl.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;SegmentedControl /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <SegmentedControl />
    </div>
  </ComponentDemo>
</template>
