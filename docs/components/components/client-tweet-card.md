---
title: Client Tweet Card
description: A social post card with avatar, handle, text, and like / repost / reply counts.
---

# Client Tweet Card

A social post card with avatar, handle, text, and like / repost / reply counts. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/client-tweet-card.

::demo-client-tweet-card
::

## Installation

Copy `registry/new-york/client-tweet-card/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/client-tweet-card/`.

## Usage

```vue
<script setup lang="ts">
  import ClientTweetCard from '~/components/ui/client-tweet-card/ClientTweetCard.vue';
</script>

<template>
  <ClientTweetCard />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `name` | `string` | `'Ada Lovelace'` | Author name. |
| `handle` | `string` | `'@ada'` | Author handle. |
| `text` | `string` | `'…'` | Post text. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/client-tweet-card
