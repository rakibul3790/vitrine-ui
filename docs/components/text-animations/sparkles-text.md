---
title: Sparkles Text
description: Headline text with tiny four-point sparkles twinkling around it.
---

# Sparkles Text

Headline text with tiny four-point sparkles twinkling around it. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/sparkles-text.

::demo-sparkles-text
::

## Installation

Copy `registry/new-york/sparkles-text/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/sparkles-text/`.

## Usage

```vue
<script setup lang="ts">
  import SparklesText from '~/components/ui/sparkles-text/SparklesText.vue';
</script>

<template>
  <SparklesText />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `text` | `string` | `'Sparkles'` | Text to display. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/sparkles-text
