---
title: Avatar Circles
description: Overlapping avatar circles with a count badge for the rest of the group.
---

# Avatar Circles

Overlapping avatar circles with a count badge for the rest of the group. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/avatar-circles.

::demo-avatar-circles
::

## Installation

Copy `registry/new-york/avatar-circles/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/avatar-circles/`.

## Usage

```vue
<script setup lang="ts">
  import AvatarCircles from '~/components/ui/avatar-circles/AvatarCircles.vue';
</script>

<template>
  <AvatarCircles />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `names` | `string[]` | `['AK', 'JM', 'RS', 'TP', 'LN']` | Avatar initials. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/avatar-circles
