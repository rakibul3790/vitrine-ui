<script setup lang="ts">
  import ComicText from '@registry/new-york/comic-text/ComicText.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import ComicText from '~/components/ui/comic-text/ComicText.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;ComicText text=&quot;POW!&quot; class=&quot;text-6xl&quot; /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <ComicText text="POW!" class="text-6xl" />
    </div>
  </ComponentDemo>
</template>
