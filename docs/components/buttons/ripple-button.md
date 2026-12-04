---
title: Ripple Button
description: A button that ripples outward from the exact point you click.
---

# Ripple Button

A button that ripples outward from the exact point you click. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/ripple-button.

::demo-ripple-button
::

## Installation

Copy `registry/new-york/ripple-button/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/ripple-button/`.

## Usage

```vue
<script setup lang="ts">
  import RippleButton from '~/components/ui/ripple-button/RippleButton.vue';
</script>

<template>
  <RippleButton />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/ripple-button
