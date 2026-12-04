<script setup lang="ts">
  import Safari from '@registry/new-york/safari/Safari.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import Safari from '~/components/ui/safari/Safari.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;Safari url=&quot;vitrine.app&quot; /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <Safari url="vitrine.app" />
    </div>
  </ComponentDemo>
</template>
