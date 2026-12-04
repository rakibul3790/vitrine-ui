---
title: Video Text
description: Giant text filled with moving video-like colour, using background-clip.
---

# Video Text

Giant text filled with moving video-like colour, using background-clip. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/video-text.

::demo-video-text
::

## Installation

Copy `registry/new-york/video-text/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/video-text/`.

## Usage

```vue
<script setup lang="ts">
  import VideoText from '~/components/ui/video-text/VideoText.vue';
</script>

<template>
  <VideoText />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `text` | `string` | `'VIDEO'` | Text to display. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/video-text
