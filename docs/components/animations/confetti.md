---
title: Confetti
description: A canvas confetti burst: colourful pieces fly out and fall with gravity. Click to fire again.
---

# Confetti

A canvas confetti burst: colourful pieces fly out and fall with gravity. Click to fire again. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/confetti.

::demo-confetti
::

## Installation

Copy `registry/new-york/confetti/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/confetti/`.

## Usage

```vue
<script setup lang="ts">
  import Confetti from '~/components/ui/confetti/Confetti.vue';
</script>

<template>
  <Confetti />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/confetti
