---
title: Text 3D Flip
description: Words that flip over in 3D, one after another, like a split-flap board.
---

# Text 3D Flip

Words that flip over in 3D, one after another, like a split-flap board. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/text-3d-flip.

::demo-text-3d-flip
::

## Installation

Copy `registry/new-york/text-3d-flip/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/text-3d-flip/`.

## Usage

```vue
<script setup lang="ts">
  import Text3dFlip from '~/components/ui/text-3d-flip/Text3dFlip.vue';
</script>

<template>
  <Text3dFlip />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `words` | `string[]` | `['design', 'motion', 'colour', 'type']` | Words to cycle through. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/text-3d-flip
