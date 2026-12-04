<script setup lang="ts">
  import AvatarCircles from '@registry/new-york/avatar-circles/AvatarCircles.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import AvatarCircles from '~/components/ui/avatar-circles/AvatarCircles.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;AvatarCircles /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <AvatarCircles />
    </div>
  </ComponentDemo>
</template>
