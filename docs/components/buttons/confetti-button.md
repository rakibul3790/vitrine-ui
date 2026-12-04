---
title: Confetti Button
description: A button that fires a burst of confetti every time you press it.
---

# Confetti Button

A button that fires a burst of confetti every time you press it. Ported from Orea (MIT) — see https://www.orea.ink/#confetti-button.

::demo-confetti-button
::

## Installation

Copy `registry/new-york/confetti-button/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/confetti-button/`.

## Usage

```vue
<script setup lang="ts">
  import ConfettiButton from '~/components/ui/confetti-button/ConfettiButton.vue';
</script>

<template>
  <ConfettiButton />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Orea (MIT). Original: https://www.orea.ink/#confetti-button
