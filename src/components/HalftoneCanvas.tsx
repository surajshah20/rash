import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface HalftoneCanvasProps {
  assetMode: 'glb' | 'portrait' | 'letter';
  portraitUrl?: string | null;
  isDevMode: boolean;
  isTouch: boolean;
  inView: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  onWebGLError: () => void;
}

const HALFTONE_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HALFTONE_FRAG = /* glsl */ `
  uniform vec3 uDotColor;
  uniform vec3 uBgColor;
  uniform vec3 uAccentColor;
  uniform vec2 uResolution;
  varying vec3 vNormal;
  varying vec2 vUv;

  void main() {
    vec3 lightDir = normalize(vec3(0.55, 0.72, 0.85));
    float diff = clamp(dot(normalize(vNormal), lightDir), 0.0, 1.0);
    float rim = pow(1.0 - max(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), 0.0), 2.4);

    // Rotated 35-degree halftone dot grid
    float angle = 0.610865;
    mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
    vec2 gridUv = rot * (gl_FragCoord.xy / 9.5);
    vec2 cell = fract(gridUv) - 0.5;
    float dist = length(cell);

    // Dot size follows inverse brightness so shadows are dense, highlights open
    float radius = mix(0.48, 0.14, diff);
    float dotMask = 1.0 - smoothstep(radius - 0.06, radius + 0.06, dist);

    vec3 baseCol = mix(uBgColor, uDotColor, dotMask);
    // Subtle lime accent on bright rim edge
    float accentMask = smoothstep(0.62, 0.95, rim) * dotMask;
    vec3 finalCol = mix(baseCol, uAccentColor, accentMask * 0.85);

    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

const PORTRAIT_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PORTRAIT_FRAG = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec3 uDotColor;
  uniform vec3 uBgColor;
  uniform vec3 uAccentColor;
  uniform vec2 uPointer;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 parallaxUv = vUv + uPointer * 0.02;
    vec3 tex = texture2D(uTexture, clamp(parallaxUv, 0.0, 1.0)).rgb;
    float luma = dot(tex, vec3(0.299, 0.587, 0.114));

    float angle = 0.610865;
    mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
    float dPointer = length(vUv - (0.5 + uPointer * 0.35));
    float ripple = sin(dPointer * 24.0 - uTime * 3.0) * 0.05 * exp(-dPointer * 3.0);

    vec2 cell = fract(rot * (gl_FragCoord.xy / 8.5)) - 0.5;
    float radius = clamp(mix(0.48, 0.08, luma) + ripple, 0.04, 0.52);
    float dotMask = 1.0 - smoothstep(radius - 0.06, radius + 0.06, length(cell));

    vec3 col = mix(uBgColor, uDotColor, dotMask);
    if (dPointer < 0.14 && dotMask > 0.5) {
      col = mix(col, uAccentColor, 0.7);
    }
    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Builds an extruded 3D "R" letterform geometry using Three.js Shape.
 */
function createExtrudedRGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  // Outer R silhouette
  shape.moveTo(-0.85, -1.15);
  shape.lineTo(-0.32, -1.15);
  shape.lineTo(-0.32, -0.18);
  shape.lineTo(0.05, -0.18);
  shape.lineTo(0.45, -1.15);
  shape.lineTo(1.02, -1.15);
  shape.lineTo(0.54, -0.08);
  shape.bezierCurveTo(0.88, 0.08, 0.98, 0.36, 0.98, 0.62);
  shape.bezierCurveTo(0.98, 1.02, 0.66, 1.22, 0.12, 1.22);
  shape.lineTo(-0.85, 1.22);
  shape.closePath();

  // Counter hole
  const hole = new THREE.Path();
  hole.moveTo(-0.32, 0.25);
  hole.lineTo(-0.32, 0.80);
  hole.lineTo(0.08, 0.80);
  hole.bezierCurveTo(0.34, 0.80, 0.45, 0.69, 0.45, 0.52);
  hole.bezierCurveTo(0.45, 0.35, 0.34, 0.25, 0.08, 0.25);
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.48,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 4,
    curveSegments: 24,
  });
  geo.center();
  return geo;
}

const ExtrudedHalftoneR: React.FC<{
  isDevMode: boolean;
  isTouch: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}> = ({ isDevMode, isTouch, pointerRef }) => {
  const groupRef = useRef<THREE.Group>(null);
  const geometry = useMemo(() => createExtrudedRGeometry(), []);

  const uniforms = useMemo(
    () => ({
      uDotColor: { value: new THREE.Color(isDevMode ? '#F4F3EE' : '#0B0B0A') },
      uBgColor: { value: new THREE.Color(isDevMode ? '#0B0B0A' : '#F4F3EE') },
      uAccentColor: { value: new THREE.Color(isDevMode ? '#8FD4B4' : '#0E3B2A') },
      uResolution: { value: new THREE.Vector2(500, 500) },
    }),
    []
  );

  useEffect(() => {
    uniforms.uDotColor.value.set(isDevMode ? '#F4F3EE' : '#0B0B0A');
    uniforms.uBgColor.value.set(isDevMode ? '#0B0B0A' : '#F4F3EE');
  }, [isDevMode, uniforms]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;

    if (isTouch) {
      g.rotation.y = Math.sin(state.clock.elapsedTime * 0.65) * 0.34;
      g.rotation.x = Math.cos(state.clock.elapsedTime * 0.45) * 0.1;
    } else {
      const targetY = THREE.MathUtils.clamp(pointerRef.current.x * 0.48, -0.48, 0.48);
      const targetX = THREE.MathUtils.clamp(-pointerRef.current.y * 0.32, -0.32, 0.32);
      const lerp = 1 - Math.exp(-delta * 6.5);
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetY, lerp);
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetX, lerp);
    }
  });

  return (
    <group ref={groupRef} scale={0.76}>
      <mesh geometry={geometry}>
        <shaderMaterial
          vertexShader={HALFTONE_VERT}
          fragmentShader={HALFTONE_FRAG}
          uniforms={uniforms}
        />
      </mesh>
      {/* Single small lime accent dot fully inside the card */}
      <mesh position={[0.74, 0.88, 0.28]}>
        <sphereGeometry args={[0.075, 20, 20]} />
        <meshBasicMaterial color={isDevMode ? '#8FD4B4' : '#0E3B2A'} />
      </mesh>
    </group>
  );
};

const PortraitHalftonePlane: React.FC<{
  portraitUrl: string;
  isDevMode: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}> = ({ portraitUrl, isDevMode, pointerRef }) => {
  const texture = useMemo(() => new THREE.TextureLoader().load(portraitUrl), [portraitUrl]);
  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uDotColor: { value: new THREE.Color(isDevMode ? '#F4F3EE' : '#0B0B0A') },
      uBgColor: { value: new THREE.Color(isDevMode ? '#0B0B0A' : '#F4F3EE') },
      uAccentColor: { value: new THREE.Color(isDevMode ? '#8FD4B4' : '#0E3B2A') },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uTime: { value: 0 },
    }),
    [texture]
  );

  useEffect(() => {
    uniforms.uDotColor.value.set(isDevMode ? '#F4F3EE' : '#0B0B0A');
    uniforms.uBgColor.value.set(isDevMode ? '#0B0B0A' : '#F4F3EE');
  }, [isDevMode, uniforms]);

  useFrame((state, delta) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    const lerp = 1 - Math.exp(-delta * 6);
    uniforms.uPointer.value.x = THREE.MathUtils.lerp(uniforms.uPointer.value.x, pointerRef.current.x, lerp);
    uniforms.uPointer.value.y = THREE.MathUtils.lerp(uniforms.uPointer.value.y, pointerRef.current.y, lerp);
  });

  return (
    <mesh>
      <planeGeometry args={[3.4, 3.4]} />
      <shaderMaterial
        vertexShader={PORTRAIT_VERT}
        fragmentShader={PORTRAIT_FRAG}
        uniforms={uniforms}
      />
    </mesh>
  );
};

const HalftoneCanvas: React.FC<HalftoneCanvasProps> = ({
  assetMode,
  portraitUrl,
  isDevMode,
  isTouch,
  inView,
  pointerRef,
  onWebGLError,
}) => {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={inView ? 'always' : 'demand'}
      camera={{ position: [0, 0, 3.8], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      onCreated={({ gl }) => {
        if (!gl.getContext()) onWebGLError();
      }}
      style={{ width: '100%', height: '100%' }}
    >
      {assetMode === 'portrait' && portraitUrl ? (
        <PortraitHalftonePlane
          portraitUrl={portraitUrl}
          isDevMode={isDevMode}
          pointerRef={pointerRef}
        />
      ) : (
        <ExtrudedHalftoneR
          isDevMode={isDevMode}
          isTouch={isTouch}
          pointerRef={pointerRef}
        />
      )}
    </Canvas>
  );
};

export default HalftoneCanvas;
