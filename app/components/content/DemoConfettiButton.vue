<script setup lang="ts">
  import ConfettiButton from '@registry/new-york/confetti-button/ConfettiButton.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import ConfettiButton from '~/components/ui/confetti-button/ConfettiButton.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;ConfettiButton&gt;Celebrate&lt;/ConfettiButton&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <ConfettiButton>Celebrate</ConfettiButton>
    </div>
  </ComponentDemo>
</template>
