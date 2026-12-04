<script setup lang="ts">
  import Globe from '@registry/new-york/globe/Globe.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import Globe from '~/components/ui/globe/Globe.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;Globe class=&quot;h-80 w-full&quot; /&gt;
&lt;/template&gt;`">
    <div class="relative size-full min-h-80 overflow-hidden">
      <Globe class="h-80 w-full" />
    </div>
  </ComponentDemo>
</template>
