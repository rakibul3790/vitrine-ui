---
title: Skeleton Loader
description: Shimmering skeleton placeholders for loading content.
---

# Skeleton Loader

Shimmering skeleton placeholders for loading content. Ported from Orea (MIT) — see https://www.orea.ink/#skeleton-loader.

::demo-skeleton-loader
::

## Installation

Copy `registry/new-york/skeleton-loader/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/skeleton-loader/`.

## Usage

```vue
<script setup lang="ts">
  import SkeletonLoader from '~/components/ui/skeleton-loader/SkeletonLoader.vue';
</script>

<template>
  <SkeletonLoader />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Orea (MIT). Original: https://www.orea.ink/#skeleton-loader
