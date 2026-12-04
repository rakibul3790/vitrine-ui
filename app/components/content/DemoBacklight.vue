<script setup lang="ts">
  import Backlight from '@registry/new-york/backlight/Backlight.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import Backlight from '~/components/ui/backlight/Backlight.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;Backlight class=&quot;w-full max-w-md&quot; /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <Backlight class="w-full max-w-md" />
    </div>
  </ComponentDemo>
</template>
