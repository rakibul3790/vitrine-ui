<script setup lang="ts">
  import SkeletonLoader from '@registry/new-york/skeleton-loader/SkeletonLoader.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import SkeletonLoader from '~/components/ui/skeleton-loader/SkeletonLoader.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;SkeletonLoader /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <SkeletonLoader />
    </div>
  </ComponentDemo>
</template>
