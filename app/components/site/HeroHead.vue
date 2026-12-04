<script setup lang="ts">
  // The dithered head on the hero, always above the ink.
  //
  // The veil paints a solid rectangle: dots of "paper" on an "ink" ground.
  // Its ink is set to the page colour and the whole layer is cut to the
  // head's shape with a mask made from the photo itself. Inside the head the
  // ink background can never show through; outside it, the ink moves freely.
  // The veil's own hover still works, and the ink still follows the cursor.
  import DitherVeil from '@registry/new-york/dither-veil/DitherVeil.vue';
  import { DEFAULT_SRC } from '@registry/new-york/dither-veil/dither-veil';

  const colorMode = useColorMode();
  const light = computed(() => colorMode.value === 'light');

  const mask = ref<string | null>(null);
  const ground = ref('#0c0c0f');

  /** The page background as a hex colour the veil understands. */
  function readGround() {
    const c = document.createElement('canvas');
    c.width = c.height = 1;
    const x = c.getContext('2d')!;
    x.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--background').trim() || '#000';
    x.fillRect(0, 0, 1, 1);
    const [r, g, b] = x.getImageData(0, 0, 1, 1).data;
    ground.value = '#' + [r, g, b].map((v) => v!.toString(16).padStart(2, '0')).join('');
  }

  /** A soft-edged silhouette of the photo's bright shape, as a PNG data URL. */
  async function buildMask() {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = DEFAULT_SRC;
    await img.decode();
    const w = 320;
    const h = Math.round((w * img.naturalHeight) / img.naturalWidth);
    const make = () => {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      return [c, c.getContext('2d', { willReadFrequently: true })!] as const;
    };

    // 1. Threshold the photo: the head is bright, the backdrop is near black.
    const [a, ax] = make();
    ax.drawImage(img, 0, 0, w, h);
    const px = ax.getImageData(0, 0, w, h);
    for (let i = 0; i < px.data.length; i += 4) {
      const lum = (0.2126 * px.data[i]! + 0.7152 * px.data[i + 1]! + 0.0722 * px.data[i + 2]!) / 255;
      px.data[i] = px.data[i + 1] = px.data[i + 2] = 255;
      px.data[i + 3] = lum > 0.09 ? 255 : 0;
    }
    ax.putImageData(px, 0, 0);

    // 2. Grow and fill: blur, then cut again low, so shadows inside the face
    //    and a thin margin around it become solid.
    const [b, bx] = make();
    bx.filter = 'blur(4px)';
    bx.drawImage(a, 0, 0);
    const grown = bx.getImageData(0, 0, w, h);
    for (let i = 3; i < grown.data.length; i += 4) grown.data[i] = grown.data[i]! > 30 ? 255 : 0;
    bx.filter = 'none';
    bx.clearRect(0, 0, w, h);
    bx.putImageData(grown, 0, 0);

    // 3. Soften the edge a little.
    const [c, cx] = make();
    cx.filter = 'blur(1.5px)';
    cx.drawImage(b, 0, 0);
    mask.value = c.toDataURL('image/png');
  }

  onMounted(() => {
    readGround();
    buildMask().catch(() => (mask.value = null));
  });
  watch(light, () => nextTick(readGround));

  const maskStyle = computed(() =>
    mask.value
      ? {
          maskImage: `url(${mask.value})`,
          WebkitMaskImage: `url(${mask.value})`,
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          maskPosition: 'center',
          WebkitMaskPosition: 'center',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
        }
      : {},
  );
</script>

<template>
  <div
    :class="['absolute inset-0 transition-opacity duration-700', mask ? 'opacity-100' : 'opacity-0']"
    :style="maskStyle"
  >
    <DitherVeil
      :key="`${light ? 'l' : 'd'}-${ground}`"
      :ink-color="ground"
      :paper-color="light ? '#1d1b17' : '#ece8e0'"
      fit="contain"
      pattern="floyd"
      :pixel-size="2"
      :reveal-radius="130"
      :linger="1.2"
      class="absolute inset-0 size-full"
    />
  </div>
</template>
