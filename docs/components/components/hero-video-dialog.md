---
title: Hero Video Dialog
description: A hero thumbnail with a play button that opens a video dialog overlay.
---

# Hero Video Dialog

A hero thumbnail with a play button that opens a video dialog overlay. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/hero-video-dialog.

::demo-hero-video-dialog
::

## Installation

Copy `registry/new-york/hero-video-dialog/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/hero-video-dialog/`.

## Usage

```vue
<script setup lang="ts">
  import HeroVideoDialog from '~/components/ui/hero-video-dialog/HeroVideoDialog.vue';
</script>

<template>
  <HeroVideoDialog />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/hero-video-dialog
