import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
  N8AO,
  Noise,
  Vignette,
} from '@react-three/postprocessing';
import * as THREE from 'three';
import type { PerformanceProfile } from '../../utils/device';
import { NightCitySkyline } from './NightCitySkyline';
import { OperativeHelmet } from './OperativeHelmet';
import { CityScrollScenes } from './CityScrollScenes';

interface NightCityCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  heroHoverRef: React.MutableRefObject<boolean>;
  profile: PerformanceProfile;
  searchlightActive: boolean;
}

const _lookAt = new THREE.Vector3();
const _chromaticOffset = new THREE.Vector2(0.00055, 0.00055);

const SECTION_THRESHOLDS = [0.1, 0.24, 0.38, 0.52, 0.66, 0.82];

const CameraRig: React.FC<{
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}> = ({ scrollProgressRef, pointerRef, reducedMotion }) => {
  const { camera } = useThree();
  const pushInRef = useRef(0);
  const shakeRef = useRef(0);
  const lastZoneRef = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const scroll = scrollProgressRef.current;

    // Initial slow cinematic push-in (from z=7.4 to z=5.4)
    pushInRef.current = THREE.MathUtils.damp(pushInRef.current, 1, 1.35, dt);

    // Subtle camera shake impulse when crossing major depth zones
    let zone = 0;
    for (let i = 0; i < SECTION_THRESHOLDS.length; i++) {
      if (scroll >= SECTION_THRESHOLDS[i]) zone = i + 1;
    }
    if (zone !== lastZoneRef.current) {
      lastZoneRef.current = zone;
      if (!reducedMotion) shakeRef.current = 0.09;
    }
    shakeRef.current = THREE.MathUtils.damp(shakeRef.current, 0, 8.5, dt);

    const baseHeroZ = 7.4 - pushInRef.current * 2.0;
    const targetZ = baseHeroZ - scroll * 71;
    const targetY =
      (reducedMotion ? 0.25 : 0.25 + pointerRef.current.y * 0.24) -
      Math.min(1, scroll * 2.2) * 0.55;
    const targetX = reducedMotion
      ? 0
      : pointerRef.current.x * 0.42 + Math.sin(scroll * Math.PI * 3) * 0.35;

    const shakeX = shakeRef.current > 0.002 ? (Math.random() - 0.5) * shakeRef.current : 0;
    const shakeY = shakeRef.current > 0.002 ? (Math.random() - 0.5) * shakeRef.current : 0;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 4.2, dt) + shakeX;
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 4.2, dt) + shakeY;
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 4.2, dt);

    _lookAt.set(targetX * 0.35, targetY - 0.15, camera.position.z - 8.5);
    camera.lookAt(_lookAt);
  });

  return null;
};

export const NightCityCanvas: React.FC<NightCityCanvasProps> = ({
  scrollProgressRef,
  heroHoverRef,
  profile,
  searchlightActive,
}) => {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (profile.isTouch || profile.reducedMotion) return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [profile.isTouch, profile.reducedMotion]);

  if (contextLost) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,196,0,0.12)_0%,transparent_45%),radial-gradient(circle_at_75%_60%,rgba(90,122,153,0.12)_0%,transparent_50%)] bg-[#07080a]"
      />
    );
  }

  const enablePost = !profile.isMobile && !profile.isSoftwareGl && !profile.reducedMotion;
  const enableAo = enablePost && !profile.lowPower;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={profile.isMobile ? 1 : profile.dpr}
        camera={{ position: [0, 0.25, 7.4], fov: 46, near: 0.1, far: 110 }}
        gl={{
          antialias: !profile.isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          const canvas = gl.domElement;
          canvas.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          canvas.addEventListener('webglcontextrestored', () => {
            setContextLost(false);
          });
        }}
      >
        <color attach="background" args={['#07080a']} />
        <fogExp2 attach="fog" args={['#07080a', 0.042]} />

        {/* Hermetic Tactical Rim-Lit Studio Environment */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 4, 0.4, 0]}>
            <Lightformer form="rect" intensity={2.4} color="#ffc400" scale={[8, 2.5, 1]} position={[5, 4, -2]} />
            <Lightformer form="rect" intensity={2.0} color="#5a7a99" scale={[10, 4, 1]} position={[-6, 3, 2]} />
            <Lightformer form="ring" intensity={1.8} color="#e8e8e8" scale={5} position={[0, 6, 3]} />
            <Lightformer form="rect" intensity={1.1} color="#b3121f" scale={[4, 2, 1]} position={[-4, -3, 4]} />
          </group>
        </Environment>

        {/* Dramatic Noir / Hard-Rim Lighting */}
        <hemisphereLight args={['#5a7a99', '#07080a', 0.55]} />
        <directionalLight position={[4, 6, 4]} intensity={1.4} color="#ffc400" />
        <directionalLight position={[-6, 3, -4]} intensity={1.6} color="#5a7a99" />
        <directionalLight position={[0, 4, -8]} intensity={1.1} color="#e8e8e8" />

        <CameraRig
          scrollProgressRef={scrollProgressRef}
          pointerRef={pointerRef}
          reducedMotion={profile.reducedMotion}
        />

        <NightCitySkyline
          reducedMotion={profile.reducedMotion}
          isMobile={profile.isMobile}
          isSoftwareGl={profile.isSoftwareGl}
          searchlightActive={searchlightActive}
        />

        <OperativeHelmet
          pointerRef={pointerRef}
          heroHoverRef={heroHoverRef}
          reducedMotion={profile.reducedMotion}
        />

        <CityScrollScenes
          pointerRef={pointerRef}
          reducedMotion={profile.reducedMotion}
        />

        {enablePost && (
          <EffectComposer multisampling={0}>
            {enableAo ? (
              <N8AO halfRes aoSamples={8} denoiseSamples={4} aoRadius={0.85} intensity={1.4} color="#07080a" />
            ) : (
              <></>
            )}
            <Bloom
              intensity={0.62}
              luminanceThreshold={0.76}
              luminanceSmoothing={0.22}
              mipmapBlur
            />
            <ChromaticAberration
              offset={_chromaticOffset}
              radialModulation
              modulationOffset={0.18}
            />
            <Noise opacity={0.032} />
            <Vignette eskil={false} offset={0.24} darkness={0.65} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
};
