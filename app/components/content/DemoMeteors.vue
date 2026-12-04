<script setup lang="ts">
  import Meteors from '@registry/new-york/meteors/Meteors.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import Meteors from '~/components/ui/meteors/Meteors.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;Meteors class=&quot;h-72 w-full&quot;&gt;&lt;p class=&quot;relative z-10 flex h-full items-center justify-center text-xl font-bold text-white&quot;&gt;Make a wish&lt;/p&gt;&lt;/Meteors&gt;
&lt;/template&gt;`">
    <div class="relative size-full min-h-72 overflow-hidden">
      <Meteors class="h-72 w-full"><p class="relative z-10 flex h-full items-center justify-center text-xl font-bold text-white">Make a wish</p></Meteors>
    </div>
  </ComponentDemo>
</template>
