---
title: Segmented Control
description: A sliding pill control to switch between a few options.
---

# Segmented Control

A sliding pill control to switch between a few options. Ported from Orea (MIT) — see https://www.orea.ink/#segmented-control.

::demo-segmented-control
::

## Installation

Copy `registry/new-york/segmented-control/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/segmented-control/`.

## Usage

```vue
<script setup lang="ts">
  import SegmentedControl from '~/components/ui/segmented-control/SegmentedControl.vue';
</script>

<template>
  <SegmentedControl />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `options` | `string[]` | `['Day', 'Week', 'Month']` | Options to choose from. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Orea (MIT). Original: https://www.orea.ink/#segmented-control
