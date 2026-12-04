---
title: Terminal
description: A terminal window that types out commands and their output, line by line, on a loop.
---

# Terminal

A terminal window that types out commands and their output, line by line, on a loop. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/terminal.

::demo-terminal
::

## Installation

Copy `registry/new-york/terminal/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/terminal/`.

## Usage

```vue
<script setup lang="ts">
  import Terminal from '~/components/ui/terminal/Terminal.vue';
</script>

<template>
  <Terminal />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/terminal
