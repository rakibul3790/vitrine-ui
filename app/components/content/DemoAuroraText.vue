<script setup lang="ts">
  import AuroraText from '@registry/new-york/aurora-text/AuroraText.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import AuroraText from '~/components/ui/aurora-text/AuroraText.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;AuroraText text=&quot;Aurora Text&quot; class=&quot;text-5xl font-extrabold&quot; /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <AuroraText text="Aurora Text" class="text-5xl font-extrabold" />
    </div>
  </ComponentDemo>
</template>
