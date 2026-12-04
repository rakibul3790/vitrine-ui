---
title: Animated Beam
description: Animated beams of light that travel along SVG paths between nodes, like a flow diagram.
---

# Animated Beam

Animated beams of light that travel along SVG paths between nodes, like a flow diagram. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/animated-beam.

::demo-animated-beam
::

## Installation

Copy `registry/new-york/animated-beam/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/animated-beam/`.

## Usage

```vue
<script setup lang="ts">
  import AnimatedBeam from '~/components/ui/animated-beam/AnimatedBeam.vue';
</script>

<template>
  <AnimatedBeam />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/animated-beam
