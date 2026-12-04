---
title: Code Comparison
description: Two code panes side by side with a draggable divider to compare before and after.
---

# Code Comparison

Two code panes side by side with a draggable divider to compare before and after. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/code-comparison.

::demo-code-comparison
::

## Installation

Copy `registry/new-york/code-comparison/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/code-comparison/`.

## Usage

```vue
<script setup lang="ts">
  import CodeComparison from '~/components/ui/code-comparison/CodeComparison.vue';
</script>

<template>
  <CodeComparison />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/code-comparison
