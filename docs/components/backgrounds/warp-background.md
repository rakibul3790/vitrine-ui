---
title: Warp Background
description: A background that warps and ripples like liquid, with drifting colour blobs.
---

# Warp Background

A background that warps and ripples like liquid, with drifting colour blobs. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/warp-background.

::demo-warp-background
::

## Installation

Copy `registry/new-york/warp-background/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/warp-background/`.

## Usage

```vue
<script setup lang="ts">
  import WarpBackground from '~/components/ui/warp-background/WarpBackground.vue';
</script>

<template>
  <WarpBackground />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/warp-background
