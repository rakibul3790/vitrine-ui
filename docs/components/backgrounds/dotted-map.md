---
title: Dotted Map
description: A world map drawn from dots on canvas, with a soft pulse travelling across it.
---

# Dotted Map

A world map drawn from dots on canvas, with a soft pulse travelling across it. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/dotted-map.

::demo-dotted-map
::

## Installation

Copy `registry/new-york/dotted-map/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/dotted-map/`.

## Usage

```vue
<script setup lang="ts">
  import DottedMap from '~/components/ui/dotted-map/DottedMap.vue';
</script>

<template>
  <DottedMap />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/dotted-map
