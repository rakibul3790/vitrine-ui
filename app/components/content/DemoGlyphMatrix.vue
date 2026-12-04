<script setup lang="ts">
  import GlyphMatrix from '@registry/new-york/glyph-matrix/GlyphMatrix.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import GlyphMatrix from '~/components/ui/glyph-matrix/GlyphMatrix.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;GlyphMatrix class=&quot;h-72 w-full&quot; /&gt;
&lt;/template&gt;`">
    <div class="relative size-full min-h-72 overflow-hidden">
      <GlyphMatrix class="h-72 w-full" />
    </div>
  </ComponentDemo>
</template>
