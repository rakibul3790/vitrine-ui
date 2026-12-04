---
title: Rotating Tabs
description: Tabs that flip in 3D when you switch between them.
---

# Rotating Tabs

Tabs that flip in 3D when you switch between them. Ported from Orea (MIT) — see https://www.orea.ink/#rotating-tabs.

::demo-rotating-tabs
::

## Installation

Copy `registry/new-york/rotating-tabs/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/rotating-tabs/`.

## Usage

```vue
<script setup lang="ts">
  import RotatingTabs from '~/components/ui/rotating-tabs/RotatingTabs.vue';
</script>

<template>
  <RotatingTabs />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Orea (MIT). Original: https://www.orea.ink/#rotating-tabs
