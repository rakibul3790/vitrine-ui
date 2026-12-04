---
title: Highlighter
description: Text with a hand-drawn marker highlight that sweeps across it.
---

# Highlighter

Text with a hand-drawn marker highlight that sweeps across it. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/highlighter.

::demo-highlighter
::

## Installation

Copy `registry/new-york/highlighter/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/highlighter/`.

## Usage

```vue
<script setup lang="ts">
  import Highlighter from '~/components/ui/highlighter/Highlighter.vue';
</script>

<template>
  <Highlighter />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `text` | `string` | `'highlighted'` | Text to highlight. |
| `color` | `string` | `'#facc15'` | Marker colour. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/highlighter
