---
title: Scroll Progress
description: A thin progress bar that fills as you scroll through a container.
---

# Scroll Progress

A thin progress bar that fills as you scroll through a container. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/scroll-progress.

::demo-scroll-progress
::

## Installation

Copy `registry/new-york/scroll-progress/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/scroll-progress/`.

## Usage

```vue
<script setup lang="ts">
  import ScrollProgress from '~/components/ui/scroll-progress/ScrollProgress.vue';
</script>

<template>
  <ScrollProgress />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/scroll-progress
