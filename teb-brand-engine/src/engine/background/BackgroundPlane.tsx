import { useAuraMaterial } from './AuraMaterial';

export function BackgroundPlane(props: {
  A: string;
  B: string;
  C: string;
  D: string;
  noise: number;
  dither: number;
}) {
  const mat = useAuraMaterial(props);

  return (
    <mesh position={[0, 0, -3]} scale={[10, 10, 1]} renderOrder={-1000}>
      <planeGeometry args={[1, 1]} />
      <primitive object={mat} attach="material" />
    </mesh>
  );
}
