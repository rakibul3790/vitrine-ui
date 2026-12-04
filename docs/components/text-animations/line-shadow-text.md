---
title: Line Shadow Text
description: Bold text with a long diagonal line shadow stretching behind it.
---

# Line Shadow Text

Bold text with a long diagonal line shadow stretching behind it. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/line-shadow-text.

::demo-line-shadow-text
::

## Installation

Copy `registry/new-york/line-shadow-text/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/line-shadow-text/`.

## Usage

```vue
<script setup lang="ts">
  import LineShadowText from '~/components/ui/line-shadow-text/LineShadowText.vue';
</script>

<template>
  <LineShadowText />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `text` | `string` | `'Shadow'` | Text to display. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/line-shadow-text
