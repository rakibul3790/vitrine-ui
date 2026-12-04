---
title: Animated Theme Toggler
description: A sun/moon toggle that spins and morphs as you switch light and dark.
---

# Animated Theme Toggler

A sun/moon toggle that spins and morphs as you switch light and dark. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/animated-theme-toggler.

::demo-animated-theme-toggler
::

## Installation

Copy `registry/new-york/animated-theme-toggler/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/animated-theme-toggler/`.

## Usage

```vue
<script setup lang="ts">
  import AnimatedThemeToggler from '~/components/ui/animated-theme-toggler/AnimatedThemeToggler.vue';
</script>

<template>
  <AnimatedThemeToggler />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/animated-theme-toggler
