---
title: Chat Conversation
description: A mock chat thread with incoming and outgoing bubbles and a typing indicator.
---

# Chat Conversation

A mock chat thread with incoming and outgoing bubbles and a typing indicator. Ported from Orea (MIT) — see https://www.orea.ink/#chat-conversation.

::demo-chat-conversation
::

## Installation

Copy `registry/new-york/chat-conversation/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/chat-conversation/`.

## Usage

```vue
<script setup lang="ts">
  import ChatConversation from '~/components/ui/chat-conversation/ChatConversation.vue';
</script>

<template>
  <ChatConversation />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Orea (MIT). Original: https://www.orea.ink/#chat-conversation
