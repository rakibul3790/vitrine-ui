<script setup lang="ts">
  import RainbowButton from '@registry/new-york/rainbow-button/RainbowButton.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import RainbowButton from '~/components/ui/rainbow-button/RainbowButton.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;RainbowButton&gt;Rainbow Button&lt;/RainbowButton&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <RainbowButton>Rainbow Button</RainbowButton>
    </div>
  </ComponentDemo>
</template>
