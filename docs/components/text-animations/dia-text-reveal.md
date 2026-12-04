---
title: Dia Text Reveal
description: Text revealed through a growing diamond clip, like a shutter opening.
---

# Dia Text Reveal

Text revealed through a growing diamond clip, like a shutter opening. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/dia-text-reveal.

::demo-dia-text-reveal
::

## Installation

Copy `registry/new-york/dia-text-reveal/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/dia-text-reveal/`.

## Usage

```vue
<script setup lang="ts">
  import DiaTextReveal from '~/components/ui/dia-text-reveal/DiaTextReveal.vue';
</script>

<template>
  <DiaTextReveal />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `text` | `string` | `'Reveal'` | Text to display. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/dia-text-reveal
