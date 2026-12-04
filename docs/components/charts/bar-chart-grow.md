---
title: Bar Chart Grow
description: A small bar chart whose bars grow in from zero, with values on hover.
---

# Bar Chart Grow

A small bar chart whose bars grow in from zero, with values on hover. Ported from Orea (MIT) — see https://www.orea.ink/#bar-chart-grow.

::demo-bar-chart-grow
::

## Installation

Copy `registry/new-york/bar-chart-grow/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/bar-chart-grow/`.

## Usage

```vue
<script setup lang="ts">
  import BarChartGrow from '~/components/ui/bar-chart-grow/BarChartGrow.vue';
</script>

<template>
  <BarChartGrow />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Orea (MIT). Original: https://www.orea.ink/#bar-chart-grow
