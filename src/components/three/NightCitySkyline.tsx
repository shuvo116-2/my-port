import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createCircuitCrestTexture,
  createCityWindowTextures,
} from '../../utils/crestTexture';

interface NightCitySkylineProps {
  reducedMotion: boolean;
  isMobile: boolean;
  isSoftwareGl: boolean;
  searchlightActive: boolean;
}

const _dummy = new THREE.Object3D();

export const NightCitySkyline: React.FC<NightCitySkylineProps> = ({
  reducedMotion,
  isMobile,
  isSoftwareGl,
  searchlightActive,
}) => {
  const buildingsRef = useRef<THREE.InstancedMesh>(null);
  const rainRef = useRef<THREE.InstancedMesh>(null);
  const searchlightPivotRef = useRef<THREE.Group>(null);
  const cloudCrestRef = useRef<THREE.Mesh>(null);
  const coneMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const crestMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const beamPowerRef = useRef(0);

  const buildingCount = isMobile ? 54 : 118;
  const rainCount = isMobile ? 95 : 280;
  const showVolumetrics = !isMobile && !isSoftwareGl;

  const { map: windowMap, emissiveMap: windowEmissive } = useMemo(
    () => createCityWindowTextures(),
    []
  );
  const crestTexture = useMemo(() => createCircuitCrestTexture(), []);

  useEffect(() => {
    return () => {
      windowMap.dispose();
      windowEmissive.dispose();
      crestTexture.dispose();
    };
  }, [windowMap, windowEmissive, crestTexture]);

  const buildingTransforms = useMemo(() => {
    let seed = 9041;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const items: { x: number; y: number; z: number; w: number; h: number; d: number }[] = [];
    for (let i = 0; i < buildingCount; i++) {
      // Leave central rooftop vista open while framing canyon towers down the city corridor
      const side = i % 2 === 0 ? -1 : 1;
      const laneOffset = 4.6 + rand() * 14.5;
      const z = -2.5 - rand() * 34;
      const x = side * laneOffset + (rand() - 0.5) * 1.4;
      const h = 7 + rand() * 18;
      const w = 1.6 + rand() * 2.4;
      const d = 1.6 + rand() * 2.4;
      items.push({ x, y: -11 + h * 0.5, z, w, h, d });
    }
    return items;
  }, [buildingCount]);

  useEffect(() => {
    const mesh = buildingsRef.current;
    if (!mesh) return;
    buildingTransforms.forEach((b, i) => {
      _dummy.position.set(b.x, b.y, b.z);
      _dummy.rotation.set(0, 0, 0);
      _dummy.scale.set(b.w, b.h, b.d);
      _dummy.updateMatrix();
      mesh.setMatrixAt(i, _dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [buildingTransforms]);

  const rainSeeds = useMemo(() => {
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    return Array.from({ length: rainCount }, () => ({
      x: (rand() - 0.5) * 26,
      y: rand() * 16 - 4,
      z: 3 - rand() * 32,
      speed: 13 + rand() * 7,
      len: 0.45 + rand() * 0.4,
    }));
  }, [rainCount]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    // Ramp searchlight activation after boot reveal
    const targetPower = searchlightActive ? 1 : 0;
    beamPowerRef.current = THREE.MathUtils.damp(beamPowerRef.current, targetPower, 2.5, dt);
    const power = beamPowerRef.current;

    // Sweep volumetric cone and project original circuit-"S" emblem onto the dark clouds
    const sweepAngle = reducedMotion ? 0.14 : Math.sin(t * 0.36) * 0.28;
    if (searchlightPivotRef.current) {
      searchlightPivotRef.current.rotation.z = sweepAngle;
    }
    if (cloudCrestRef.current) {
      cloudCrestRef.current.position.x = -3.8 - sweepAngle * 14;
      cloudCrestRef.current.position.y = 7.4 + Math.cos(t * 0.3) * 0.25;
      cloudCrestRef.current.rotation.z = Math.sin(t * 0.25) * 0.06;
    }
    if (coneMatRef.current) {
      coneMatRef.current.opacity = 0.095 * power;
    }
    if (crestMatRef.current) {
      crestMatRef.current.opacity = 0.88 * power;
    }

    // Rain particle fall animation (zero GC allocation)
    const rainMesh = rainRef.current;
    if (rainMesh) {
      for (let i = 0; i < rainSeeds.length; i++) {
        const drop = rainSeeds[i];
        if (!reducedMotion) {
          drop.y -= drop.speed * dt;
          if (drop.y < -6.5) {
            drop.y = 10.5;
          }
        }
        _dummy.position.set(drop.x, drop.y, drop.z);
        _dummy.rotation.set(0, 0, -0.09);
        _dummy.scale.set(0.014, drop.len, 0.014);
        _dummy.updateMatrix();
        rainMesh.setMatrixAt(i, _dummy.matrix);
      }
      rainMesh.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Instanced Rainy Night City Skyline */}
      <instancedMesh
        ref={buildingsRef}
        args={[undefined, undefined, buildingCount]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          map={windowMap}
          emissiveMap={windowEmissive}
          emissive="#ffffff"
          emissiveIntensity={1.15}
          roughness={0.55}
          metalness={0.35}
        />
      </instancedMesh>

      {/* Rooftop Vantage Parapet Foreground */}
      <group position={[0, -2.55, 1.4]}>
        <mesh>
          <boxGeometry args={[12, 0.35, 3.6]} />
          <meshStandardMaterial color="#14181d" roughness={0.82} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.26, -1.65]}>
          <boxGeometry args={[12, 0.24, 0.26]} />
          <meshStandardMaterial color="#1f252c" roughness={0.65} metalness={0.45} />
        </mesh>
        <mesh position={[-3.2, 0.4, -1.65]}>
          <boxGeometry args={[0.9, 0.06, 0.08]} />
          <meshStandardMaterial
            color="#b3121f"
            emissive="#b3121f"
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Rain Streaks */}
      <instancedMesh
        ref={rainRef}
        args={[undefined, undefined, rainCount]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#7ea3c4" transparent opacity={0.34} depthWrite={false} />
      </instancedMesh>

      {/* Dark Cloud Layer & Projected Circuit-"S" Emblem */}
      <group position={[0, 8.2, -24]}>
        <mesh rotation={[Math.PI * 0.42, 0, 0]}>
          <planeGeometry args={[56, 26]} />
          <meshBasicMaterial color="#0b0d12" transparent opacity={0.86} depthWrite={false} />
        </mesh>
      </group>

      <mesh ref={cloudCrestRef} position={[-3.8, 7.4, -21]} rotation={[0.25, 0.14, 0]}>
        <planeGeometry args={[6.8, 6.8]} />
        <meshBasicMaterial
          ref={crestMatRef}
          map={crestTexture}
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Searchlight Projector Tower & Volumetric Cone (skipped on mobile/softwareGL) */}
      <group position={[-4.5, -2.2, -6.5]} ref={searchlightPivotRef}>
        <mesh>
          <cylinderGeometry args={[0.28, 0.42, 0.65, 12]} />
          <meshStandardMaterial color="#1f252c" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.35, 0]}>
          <sphereGeometry args={[0.2, 12, 12]} />
          <meshStandardMaterial
            color="#ffc400"
            emissive="#ffc400"
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>

        {showVolumetrics && (
          <mesh position={[1.2, 9.6, -12.5]} rotation={[-0.68, -0.05, 0]}>
            <coneGeometry args={[4.4, 24, 24, 1, true]} />
            <meshBasicMaterial
              ref={coneMatRef}
              color="#ffc400"
              transparent
              opacity={0}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        )}
      </group>
    </group>
  );
};
