<script lang="ts">
  import { onMount } from 'svelte';
  import MorphOrb from './lib/components/MorphOrb.svelte';
  import { getOrbTheme } from './lib/orbThemes';

  export let size = 28;
  export let variant: 'idle' | 'listening' = 'idle';

  const ghost = getOrbTheme('ghost-clear');
  let audioLevel = 0.02;
  let raf = 0;

  onMount(() => {
    const tick = (time: number) => {
      const phase = time / (variant === 'idle' ? 1800 : 1250);
      const pulse = (Math.sin(phase) + 1) * 0.5;
      audioLevel = variant === 'idle'
        ? 0.015 + pulse * 0.03
        : 0.06 + pulse * 0.06;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  });
</script>

<MorphOrb
  {size}
  speed={variant === 'idle' ? 0.36 : 0.48}
  distortion={variant === 'idle' ? 0.16 : 0.22}
  rotationSpeed={variant === 'idle' ? 0.12 : 0.16}
  baseColor={ghost.baseColor}
  accentColor={ghost.accentColor}
  valleyColor={ghost.valleyColor}
  peakColor={ghost.peakColor}
  glowColor={ghost.glowColor}
  opacity={variant === 'idle' ? Math.max(ghost.opacity, 0.78) : Math.max(ghost.opacity, 0.84)}
  {audioLevel}
/>
