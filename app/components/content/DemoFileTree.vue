<script setup lang="ts">
  import FileTree from '@registry/new-york/file-tree/FileTree.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import FileTree from '~/components/ui/file-tree/FileTree.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;FileTree /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <FileTree />
    </div>
  </ComponentDemo>
</template>
