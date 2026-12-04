---
title: Rainbow Search
description: A search input wrapped in a slowly flowing rainbow border.
---

# Rainbow Search

A search input wrapped in a slowly flowing rainbow border. Ported from Orea (MIT) — see https://www.orea.ink/#rainbow-search.

::demo-rainbow-search
::

## Installation

Copy `registry/new-york/rainbow-search/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/rainbow-search/`.

## Usage

```vue
<script setup lang="ts">
  import RainbowSearch from '~/components/ui/rainbow-search/RainbowSearch.vue';
</script>

<template>
  <RainbowSearch />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `placeholder` | `string` | `'Search components…'` | Placeholder text. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Orea (MIT). Original: https://www.orea.ink/#rainbow-search
