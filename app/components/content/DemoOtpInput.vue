<script setup lang="ts">
  import OtpInput from '@registry/new-york/otp-input/OtpInput.vue';
</script>

<template>
  <ComponentDemo :code="`&lt;script setup lang=&quot;ts&quot;&gt;
  import OtpInput from '~/components/ui/otp-input/OtpInput.vue';
&lt;/script&gt;

&lt;template&gt;
  &lt;OtpInput /&gt;
&lt;/template&gt;`">
    <div class="flex size-full items-center justify-center p-6">
      <OtpInput />
    </div>
  </ComponentDemo>
</template>
