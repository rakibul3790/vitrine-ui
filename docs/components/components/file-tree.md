---
title: File Tree
description: A collapsible file tree with folders, files and icons. Click a folder to open or close it.
---

# File Tree

A collapsible file tree with folders, files and icons. Click a folder to open or close it. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/file-tree.

::demo-file-tree
::

## Installation

Copy `registry/new-york/file-tree/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/file-tree/`.

## Usage

```vue
<script setup lang="ts">
  import FileTree from '~/components/ui/file-tree/FileTree.vue';
</script>

<template>
  <FileTree />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/file-tree
