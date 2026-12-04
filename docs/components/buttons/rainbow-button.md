---
title: Rainbow Button
description: A button with a rainbow gradient border that slowly flows around it.
---

# Rainbow Button

A button with a rainbow gradient border that slowly flows around it. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/rainbow-button.

::demo-rainbow-button
::

## Installation

Copy `registry/new-york/rainbow-button/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/rainbow-button/`.

## Usage

```vue
<script setup lang="ts">
  import RainbowButton from '~/components/ui/rainbow-button/RainbowButton.vue';
</script>

<template>
  <RainbowButton />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/rainbow-button
