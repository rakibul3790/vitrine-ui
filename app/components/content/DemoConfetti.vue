<script setup lang="ts">
  import Confetti from '@registry/new-york/confetti/Confetti.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import Confetti from '~/components/ui/confetti/Confetti.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;Confetti /&gt;
&lt;/template&gt;`">
    <div class="relative size-full min-h-64 overflow-hidden">
      <Confetti />
    </div>
  </ComponentDemo>
</template>
