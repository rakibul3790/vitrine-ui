<script setup lang="ts">
  import RippleButton from '@registry/new-york/ripple-button/RippleButton.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import RippleButton from '~/components/ui/ripple-button/RippleButton.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;RippleButton&gt;Ripple Button&lt;/RippleButton&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <RippleButton>Ripple Button</RippleButton>
    </div>
  </ComponentDemo>
</template>
