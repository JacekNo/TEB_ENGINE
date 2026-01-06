import { Canvas } from '@react-three/fiber';

import { useAppStore } from '@/state/store';
import { resolvePreset } from '@/engine/resolve/resolvePreset';
import { resolveBackgroundColors } from '@/engine/background/resolveBackground';
import { BackgroundPlane } from '@/engine/background/BackgroundPlane';

export function Stage() {
  const recipe = useAppStore((s) => s.recipe);
  const preset = resolvePreset(recipe);

  const { a, b } = resolveBackgroundColors({
    preset,
    brand: recipe.brand,
    seed: recipe.seed,
    eventType: 'generic',
  });

  const noise = preset.background.overlay.noise;
  const dither = preset.background.overlay.dithering;


  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 6], fov: 40 }}>
      <BackgroundPlane
        A={a}
        B={b}
        C={b}
        D={a}
        noise={noise}
        dither={dither}
        />

      <mesh>
        <boxGeometry />
        <meshBasicMaterial />
      </mesh>
    </Canvas>
  );
}
