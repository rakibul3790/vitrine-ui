<script setup lang="ts">
  import DiaTextReveal from '@registry/new-york/dia-text-reveal/DiaTextReveal.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import DiaTextReveal from '~/components/ui/dia-text-reveal/DiaTextReveal.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;DiaTextReveal text=&quot;Reveal&quot; class=&quot;text-5xl&quot; /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <DiaTextReveal text="Reveal" class="text-5xl" />
    </div>
  </ComponentDemo>
</template>
