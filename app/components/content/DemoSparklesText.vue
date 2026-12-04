<script setup lang="ts">
  import SparklesText from '@registry/new-york/sparkles-text/SparklesText.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import SparklesText from '~/components/ui/sparkles-text/SparklesText.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;SparklesText text=&quot;Sparkles&quot; class=&quot;text-5xl&quot; /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <SparklesText text="Sparkles" class="text-5xl" />
    </div>
  </ComponentDemo>
</template>
