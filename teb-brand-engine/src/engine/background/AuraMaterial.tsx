import * as THREE from 'three';
import { useMemo } from 'react';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;

  varying vec2 vUv;

  uniform vec3 uA; // top-left
  uniform vec3 uB; // top-right
  uniform vec3 uC; // bottom-left
  uniform vec3 uD; // bottom-right

  uniform float uNoise;      // 0..1
  uniform float uDither;     // 0..1

  // hash noise (cheap)
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  // ordered-ish dither (simple)
  float dither(vec2 uv) {
    // 4x4 pattern
    vec2 p = floor(mod(uv * 512.0, 4.0));
    float idx = p.x + p.y * 4.0;
    // normalized 0..1
    return (idx / 16.0) - 0.5;
  }

  void main() {
    // bilinear mix (mesh-gradient core)
    vec3 top = mix(uA, uB, vUv.x);
    vec3 bottom = mix(uC, uD, vUv.x);
    vec3 col = mix(bottom, top, vUv.y);

    // subtle film grain
    float n = hash(vUv * 900.0) - 0.5;
    col += n * uNoise;

    // dithering to reduce banding
    float d = dither(vUv) * uDither;
    col += d / 255.0;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function useAuraMaterial(params: {
  A: string;
  B: string;
  C: string;
  D: string;
  noise: number;
  dither: number;
}) {
  return useMemo(() => {
    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uA: { value: new THREE.Color(params.A) },
        uB: { value: new THREE.Color(params.B) },
        uC: { value: new THREE.Color(params.C) },
        uD: { value: new THREE.Color(params.D) },
        uNoise: { value: params.noise },
        uDither: { value: params.dither },
      },
      depthWrite: false,
      depthTest: true,
    });

    return mat;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.A, params.B, params.C, params.D, params.noise, params.dither]);
}
