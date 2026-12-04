---
title: OTP Input
description: Six one-digit inputs for a verification code, auto-advancing as you type.
---

# OTP Input

Six one-digit inputs for a verification code, auto-advancing as you type. Ported from Orea (MIT) — see https://www.orea.ink/#otp-input.

::demo-otp-input
::

## Installation

Copy `registry/new-york/otp-input/` into your project (see `CLAUDE.md` for the
full steps), keeping the folder name: `components/ui/otp-input/`.

## Usage

```vue
<script setup lang="ts">
  import OtpInput from '~/components/ui/otp-input/OtpInput.vue';
</script>

<template>
  <OtpInput />
</template>
```

## Props

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `class` | `string` | `''` | Extra classes. |

## Credits

Ported from Orea (MIT). Original: https://www.orea.ink/#otp-input
