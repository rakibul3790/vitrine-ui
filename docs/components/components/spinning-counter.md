---
title: Spinning Counter
description: Digits that spin like a slot machine reel to their final value.
---

# Spinning Counter

Digits that spin like a slot machine reel to their final value. Ported from Orea (MIT) — see https://www.orea.ink/#spinning-counter.

::demo-spinning-counter
::

## Installation

Copy `registry/new-york/spinning-counter/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/spinning-counter/`.

## Usage

```vue
<script setup lang="ts">
  import SpinningCounter from '~/components/ui/spinning-counter/SpinningCounter.vue';
</script>

<template>
  <SpinningCounter />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `value` | `number` | `2026` | Final value. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Orea (MIT). Original: https://www.orea.ink/#spinning-counter
