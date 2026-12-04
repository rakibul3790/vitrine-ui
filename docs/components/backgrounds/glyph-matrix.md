---
title: Glyph Matrix
description: A falling rain of glyphs and symbols on canvas, Matrix-style.
---

# Glyph Matrix

A falling rain of glyphs and symbols on canvas, Matrix-style. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/glyph-matrix.

::demo-glyph-matrix
::

## Installation

Copy `registry/new-york/glyph-matrix/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/glyph-matrix/`.

## Usage

```vue
<script setup lang="ts">
  import GlyphMatrix from '~/components/ui/glyph-matrix/GlyphMatrix.vue';
</script>

<template>
  <GlyphMatrix />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/glyph-matrix
