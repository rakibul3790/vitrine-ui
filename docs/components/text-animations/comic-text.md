---
title: Comic Text
description: Bold comic-book headline text with a hard outline and offset shadow.
---

# Comic Text

Bold comic-book headline text with a hard outline and offset shadow. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/comic-text.

::demo-comic-text
::

## Installation

Copy `registry/new-york/comic-text/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/comic-text/`.

## Usage

```vue
<script setup lang="ts">
  import ComicText from '~/components/ui/comic-text/ComicText.vue';
</script>

<template>
  <ComicText />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `text` | `string` | `'POW!'` | Text to display. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/comic-text
