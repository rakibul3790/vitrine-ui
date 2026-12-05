<script setup lang="ts">
  import ElasticMesh from '~/components/ui/elastic-mesh/ElasticMesh.vue';

  // Claude's default light theme: warm off-white paper, not orange.
  // The mesh itself is that same paper-white (#FAF9F5), matte clay,
  // lit for a light page — so it reads as puffy white clay on cream.
  const CLAUDE_PAPER = '#FAF9F5';

  useHead({ title: 'Rakib — Elastic Mesh · Vitrine' });
</script>

<template>
  <main class="min-h-dvh" style="background: #faf9f5; color: #1f1e1d">
    <div class="mx-auto max-w-5xl px-5 py-10 md:py-14">
      <p class="text-xs font-semibold tracking-[0.2em] uppercase" style="color: #d97757">
        Vitrine · #056 Elastic Mesh
      </p>
      <h1 class="mt-3 text-3xl font-bold md:text-4xl">Rakib</h1>
      <p class="mt-2 max-w-xl text-sm leading-relaxed" style="color: #6b6560">
        Claude-এর ডিফল্ট থিমের সাদাটে ক্রিম রঙে — কমলা (#ff5a1f) নয়।
        লেখাটা চাপ দাও, টানো, খোঁচা দাও — জেলির মতো দুলবে।
      </p>

      <!-- The mesh fills its parent, so the parent needs a real height.
           A slightly deeper warm-cream panel sits behind the paper-white
           letters so the white clay still reads on a light page. -->
      <div
        class="relative mt-8 h-[420px] w-full overflow-hidden rounded-3xl border md:h-[500px]"
        style="background: radial-gradient(120% 100% at 50% 0%, #f3eee2 0%, #e9e1cf 55%, #ddd2ba 100%); border-color: #e3dccb"
      >
        <ElasticMesh
          text="Rakib"
          material="clay"
          :color="CLAUDE_PAPER"
          :inflate="1"
          :stiffness="0.5"
          :wobble="0.6"
          :grab-radius="70"
          :stretch="0.5"
          :press="0.5"
          :shadow="0.6"
          theme="light"
        />
        <p class="pointer-events-none absolute inset-x-0 bottom-4 z-10 text-center text-sm select-none" style="color: #6b6560">
          Press, poke and pull
        </p>
      </div>

      <div class="mt-6 flex flex-wrap items-center gap-3 text-xs">
        <span class="inline-flex items-center gap-2 rounded-full border px-3 py-1.5" style="border-color: #e3dccb; background: #fff">
          <span class="inline-block h-3.5 w-3.5 rounded-full border" style="background: #faf9f5; border-color: #d8d0bd" />
          Mesh colour <code class="font-mono">#FAF9F5</code> · Claude paper-white
        </span>
        <span class="inline-flex items-center gap-2 rounded-full border px-3 py-1.5" style="border-color: #e3dccb; background: #fff">
          Page <code class="font-mono">#FAF9F5</code> · text <code class="font-mono">#1F1E1D</code> · accent <code class="font-mono">#D97757</code>
        </span>
        <span class="rounded-full border px-3 py-1.5" style="border-color: #e3dccb; background: #fff">
          material <code class="font-mono">clay</code> · theme <code class="font-mono">light</code>
        </span>
      </div>

      <pre class="mt-6 overflow-x-auto rounded-2xl p-5 text-[13px] leading-relaxed" style="background: #1f1e1d; color: #f5f0e6"><code>&lt;div class="relative h-125 w-full"&gt;
  &lt;ElasticMesh
    text="Rakib"
    material="clay"
    color="#FAF9F5"
    :stiffness="0.5"
    :wobble="0.6"
    :grab-radius="70"
    theme="light"
  /&gt;
&lt;/div&gt;</code></pre>

      <p class="mt-4 text-xs" style="color: #8a837c">
        ফাইল: <code class="font-mono">app/components/ui/elastic-mesh/ElasticMesh.vue</code> ·
        পেজ: <code class="font-mono">app/pages/rakib.vue</code> · রুট: <code class="font-mono">/rakib</code>
      </p>
    </div>
  </main>
</template>
