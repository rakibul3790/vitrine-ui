<script setup lang="ts">
  import Android from '@registry/new-york/android/Android.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import Android from '~/components/ui/android/Android.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;Android /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <Android />
    </div>
  </ComponentDemo>
</template>
