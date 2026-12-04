---
title: Safari
description: A Safari browser window mockup frame to showcase a website.
---

# Safari

A Safari browser window mockup frame to showcase a website. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/safari.

::demo-safari
::

## Installation

Copy `registry/new-york/safari/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/safari/`.

## Usage

```vue
<script setup lang="ts">
  import Safari from '~/components/ui/safari/Safari.vue';
</script>

<template>
  <Safari />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `url` | `string` | `'vitrine.app'` | URL shown in the address bar. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/safari
