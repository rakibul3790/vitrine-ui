<script setup lang="ts">
  import Highlighter from '@registry/new-york/highlighter/Highlighter.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import Highlighter from '~/components/ui/highlighter/Highlighter.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;p class=&quot;text-3xl font-bold&quot;&gt;This word is &lt;Highlighter text=&quot;highlighted&quot; /&gt;&lt;/p&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <p class="text-3xl font-bold">This word is <Highlighter text="highlighted" /></p>
    </div>
  </ComponentDemo>
</template>
