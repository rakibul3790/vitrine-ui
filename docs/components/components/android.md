---
title: Android
description: An Android phone mockup frame to showcase an app screen.
---

# Android

An Android phone mockup frame to showcase an app screen. Ported from Magic UI (MIT) — see https://magicui.design/docs/components/android.

::demo-android
::

## Installation

Copy `registry/new-york/android/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/android/`.

## Usage

```vue
<script setup lang="ts">
  import Android from '~/components/ui/android/Android.vue';
</script>

<template>
  <Android />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Magic UI (MIT). Original: https://magicui.design/docs/components/android
