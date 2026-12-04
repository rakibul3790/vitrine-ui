---
title: Backlight
description: A soft glow that follows the cursor behind an image or video, like stage lighting.
---

# Backlight

A soft glow that follows the cursor behind an image or video, like stage lighting. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/backlight.

::demo-backlight
::

## Installation

Copy `registry/new-york/backlight/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/backlight/`.

## Usage

```vue
<script setup lang="ts">
  import Backlight from '~/components/ui/backlight/Backlight.vue';
</script>

<template>
  <Backlight />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `color` | `string` | `'#7c3aed'` | Glow colour. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/backlight
