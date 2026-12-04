---
title: Aurora Text
description: Headline text filled with a slowly shifting aurora gradient.
---

# Aurora Text

Headline text filled with a slowly shifting aurora gradient. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/aurora-text.

::demo-aurora-text
::

## Installation

Copy `registry/new-york/aurora-text/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/aurora-text/`.

## Usage

```vue
<script setup lang="ts">
  import AuroraText from '~/components/ui/aurora-text/AuroraText.vue';
</script>

<template>
  <AuroraText />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `text` | `string` | `'Aurora'` | Text to display. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/aurora-text
