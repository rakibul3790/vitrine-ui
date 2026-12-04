<script setup lang="ts">
  import HeroVideoDialog from '@registry/new-york/hero-video-dialog/HeroVideoDialog.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import HeroVideoDialog from '~/components/ui/hero-video-dialog/HeroVideoDialog.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;HeroVideoDialog /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <HeroVideoDialog />
    </div>
  </ComponentDemo>
</template>
