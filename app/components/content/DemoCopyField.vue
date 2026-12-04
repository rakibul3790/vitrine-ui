<script setup lang="ts">
  import CopyField from '@registry/new-york/copy-field/CopyField.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import CopyField from '~/components/ui/copy-field/CopyField.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;CopyField value=&quot;npm install vitrine&quot; /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <CopyField value="npm install vitrine" />
    </div>
  </ComponentDemo>
</template>
