<script setup lang="ts">
  import ChatConversation from '@registry/new-york/chat-conversation/ChatConversation.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import ChatConversation from '~/components/ui/chat-conversation/ChatConversation.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;ChatConversation /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <ChatConversation />
    </div>
  </ComponentDemo>
</template>
