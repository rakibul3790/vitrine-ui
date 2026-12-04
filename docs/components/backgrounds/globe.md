---
title: Globe
description: An interactive 3D globe: a wireframe sphere with glowing points, slowly rotating, draggable to spin it.
---

# Globe

An interactive 3D globe: a wireframe sphere with glowing points, slowly rotating, draggable to spin it. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/globe.

::demo-globe
::

## Installation

Copy `registry/new-york/globe/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/globe/`.

## Usage

```vue
<script setup lang="ts">
  import Globe from '~/components/ui/globe/Globe.vue';
</script>

<template>
  <Globe />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `speed` | `number` | `0.4` | Rotation speed. |
| `color` | `string` | `'#22d3ee'` | Globe colour. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/globe
