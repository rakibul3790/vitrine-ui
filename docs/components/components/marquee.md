---
title: Marquee
description: A generic infinite scrolling strip: logos, text or any content, looping seamlessly in either direction.
---

# Marquee

A generic infinite scrolling strip: logos, text or any content, looping seamlessly in either direction. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/marquee.

::demo-marquee
::

## Installation

Copy `registry/new-york/marquee/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/marquee/`.

## Usage

```vue
<script setup lang="ts">
  import Marquee from '~/components/ui/marquee/Marquee.vue';
</script>

<template>
  <Marquee />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `reverse` | `boolean` | `false` | Scroll in reverse. |
| `speed` | `number` | `30` | Loop duration in seconds. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/marquee
