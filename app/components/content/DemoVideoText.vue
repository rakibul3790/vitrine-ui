<script setup lang="ts">
  import VideoText from '@registry/new-york/video-text/VideoText.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import VideoText from '~/components/ui/video-text/VideoText.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;VideoText text=&quot;VIDEO&quot; class=&quot;text-7xl&quot; /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <VideoText text="VIDEO" class="text-7xl" />
    </div>
  </ComponentDemo>
</template>
