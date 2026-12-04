---
title: Icon Cloud
description: A rotating 3D cloud of icons and labels, orbiting in a sphere.
---

# Icon Cloud

A rotating 3D cloud of icons and labels, orbiting in a sphere. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/icon-cloud.

::demo-icon-cloud
::

## Installation

Copy `registry/new-york/icon-cloud/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/icon-cloud/`.

## Usage

```vue
<script setup lang="ts">
  import IconCloud from '~/components/ui/icon-cloud/IconCloud.vue';
</script>

<template>
  <IconCloud />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/icon-cloud
