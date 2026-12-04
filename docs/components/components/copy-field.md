---
title: Copy Field
description: A read-only field with a copy button that confirms when copied.
---

# Copy Field

A read-only field with a copy button that confirms when copied. Ported from Orea (MIT) — see https://www.orea.ink/#copy-field.

::demo-copy-field
::

## Installation

Copy `registry/new-york/copy-field/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/copy-field/`.

## Usage

```vue
<script setup lang="ts">
  import CopyField from '~/components/ui/copy-field/CopyField.vue';
</script>

<template>
  <CopyField />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `value` | `string` | `'npm install vitrine'` | Text to copy. |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Orea (MIT). Original: https://www.orea.ink/#copy-field
