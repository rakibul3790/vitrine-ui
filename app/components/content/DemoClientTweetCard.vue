<script setup lang="ts">
  import ClientTweetCard from '@registry/new-york/client-tweet-card/ClientTweetCard.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import ClientTweetCard from '~/components/ui/client-tweet-card/ClientTweetCard.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;ClientTweetCard /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <ClientTweetCard />
    </div>
  </ComponentDemo>
</template>
