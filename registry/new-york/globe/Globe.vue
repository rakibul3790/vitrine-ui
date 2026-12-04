<script setup lang="ts">
  import { onBeforeUnmount, onMounted, ref } from 'vue';
  import * as THREE from 'three';
  import { cn } from '~/lib/utils';

  const props = withDefaults(defineProps<{ class?: string; speed?: number; color?: string }>(), { class: '', speed: 0.4, color: '#22d3ee' });
  const host = ref<HTMLDivElement | null>(null);
  let raf = 0; let renderer: THREE.WebGLRenderer | null = null;
  let rotX = 0.4; let rotY = 0; let dragging = false; let px = 0; let py = 0;
  const onDown = (e: PointerEvent) => { dragging = true; px = e.clientX; py = e.clientY; };
  const onMove = (e: PointerEvent) => { if (!dragging) return; rotY += (e.clientX - px) * 0.005; rotX += (e.clientY - py) * 0.003; px = e.clientX; py = e.clientY; };
  const onUp = () => { dragging = false; };

  onMounted(() => {
    if (!host.value) return;
    const w = host.value.clientWidth || 400; const h = host.value.clientHeight || 300;
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h); renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    host.value.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    camera.position.z = 3.4;
    const group = new THREE.Group(); scene.add(group);
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(1.15, 28, 20), new THREE.MeshBasicMaterial({ color: props.color, wireframe: true, transparent: true, opacity: 0.28 }));
    group.add(sphere);
    const pts: number[] = [];
    const N = 420;
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2; const r = Math.sqrt(Math.max(0, 1 - y * y));
      const th = i * 2.39996; pts.push(Math.cos(th) * r * 1.16, y * 1.16, Math.sin(th) * r * 1.16);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    group.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: props.color, size: 0.035 })));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.006, 8, 100), new THREE.MeshBasicMaterial({ color: props.color, transparent: true, opacity: 0.5 }));
    ring.rotation.x = Math.PI / 2.4; group.add(ring);
    host.value.addEventListener('pointerdown', onDown); window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
    const tick = () => { if (!dragging) rotY += 0.002 * props.speed * 2; group.rotation.y = rotY; group.rotation.x = rotX; renderer!.render(scene, camera); raf = requestAnimationFrame(tick); };
    tick();
  });

  onBeforeUnmount(() => { cancelAnimationFrame(raf); renderer?.dispose(); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); });
</script>

<template>
  <div ref="host" :class="cn('relative size-full cursor-grab overflow-hidden', props.class)" />
</template>
