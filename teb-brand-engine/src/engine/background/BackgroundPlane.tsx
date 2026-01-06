import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useAuraMaterial } from './AuraMaterial';

export function BackgroundPlane(props: {
  A: string; B: string; C: string; D: string;
  noise: number; dither: number;
  speed: number;
}) {
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  const mat = useAuraMaterial(props);

  useEffect(() => {
    materialRef.current = mat as THREE.ShaderMaterial;
  }, [mat]);

  useFrame(({ clock }) => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
  });

  return (
    <mesh position={[0, 0, -3]} scale={[10, 10, 1]} renderOrder={-1000}>
      <planeGeometry args={[1, 1]} />
      <primitive object={mat} attach="material" />
    </mesh>
  );
}
