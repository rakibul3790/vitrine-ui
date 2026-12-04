---
title: Orbiting Circles
description: Icons orbiting a centre on concentric rings, like planets.
---

# Orbiting Circles

Icons orbiting a centre on concentric rings, like planets. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/orbiting-circles.

::demo-orbiting-circles
::

## Installation

Copy `registry/new-york/orbiting-circles/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/orbiting-circles/`.

## Usage

```vue
<script setup lang="ts">
  import OrbitingCircles from '~/components/ui/orbiting-circles/OrbitingCircles.vue';
</script>

<template>
  <OrbitingCircles />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/orbiting-circles
