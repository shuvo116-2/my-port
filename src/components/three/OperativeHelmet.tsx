import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface OperativeHelmetProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  heroHoverRef: React.MutableRefObject<boolean>;
  reducedMotion: boolean;
}

export const OperativeHelmet: React.FC<OperativeHelmetProps> = ({
  pointerRef,
  heroHoverRef,
  reducedMotion,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const headPivotRef = useRef<THREE.Group>(null);
  const visorMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const visorLightRef = useRef<THREE.PointLight>(null);
  const localHoverRef = useRef(false);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      rootRef.current.position.y = reducedMotion ? 0.12 : 0.12 + Math.sin(t * 1.15) * 0.08;
    }

    if (headPivotRef.current) {
      const targetYaw = reducedMotion
        ? -0.18
        : pointerRef.current.x * 0.48 + Math.sin(t * 0.45) * 0.14;
      const targetPitch = reducedMotion ? 0.02 : -pointerRef.current.y * 0.28;
      headPivotRef.current.rotation.y = THREE.MathUtils.damp(
        headPivotRef.current.rotation.y,
        targetYaw,
        5.5,
        dt
      );
      headPivotRef.current.rotation.x = THREE.MathUtils.damp(
        headPivotRef.current.rotation.x,
        targetPitch,
        5.5,
        dt
      );
    }

    // Flicker visor illumination when hovered
    const isHover = heroHoverRef.current || localHoverRef.current;
    const flicker =
      isHover && !reducedMotion
        ? 0.55 + Math.abs(Math.sin(t * 36.0) * Math.cos(t * 21.0)) * 1.9
        : 1.0;

    if (visorMatRef.current) {
      visorMatRef.current.emissiveIntensity = 2.1 * flicker;
    }
    if (visorLightRef.current) {
      visorLightRef.current.intensity = 1.9 * flicker;
    }
  });

  return (
    <group ref={rootRef} position={[1.45, 0.12, 1.35]}>
      <group
        ref={headPivotRef}
        onPointerOver={() => {
          localHoverRef.current = true;
        }}
        onPointerOut={() => {
          localHoverRef.current = false;
        }}
      >
        {/* Neck / Collar Tactical Mount */}
        <mesh position={[0, -0.92, -0.06]}>
          <cylinderGeometry args={[0.42, 0.54, 0.45, 8]} />
          <meshStandardMaterial color="#14181d" metalness={0.82} roughness={0.42} />
        </mesh>

        {/* Main Armored Cranium Dome */}
        <mesh position={[0, 0.18, -0.08]} scale={[0.92, 1.02, 1.12]}>
          <octahedronGeometry args={[0.88, 2]} />
          <meshStandardMaterial color="#101318" metalness={0.88} roughness={0.22} />
        </mesh>

        {/* Central Dorsal Armored Spine Crest */}
        <mesh position={[0, 0.62, -0.05]} rotation={[0.15, 0, 0]}>
          <boxGeometry args={[0.16, 0.48, 1.45]} />
          <meshStandardMaterial color="#1f252c" metalness={0.92} roughness={0.18} />
        </mesh>

        {/* Heavy Angular Brow Hood Shield */}
        <mesh position={[0, 0.36, 0.62]} rotation={[0.26, 0, 0]}>
          <boxGeometry args={[1.28, 0.24, 0.52]} />
          <meshStandardMaterial color="#14181d" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Glowing Signal-Yellow Visor Slit */}
        <mesh position={[0, 0.12, 0.8]}>
          <boxGeometry args={[1.08, 0.11, 0.14]} />
          <meshStandardMaterial
            ref={visorMatRef}
            color="#ffc400"
            emissive="#ffc400"
            emissiveIntensity={2.1}
            toneMapped={false}
            roughness={0.1}
          />
        </mesh>

        {/* Side Visor Cheek Angled Fins */}
        {[-0.56, 0.56].map((x, idx) => (
          <mesh
            key={idx}
            position={[x, 0.08, 0.58]}
            rotation={[0.08, idx === 0 ? 0.38 : -0.38, idx === 0 ? -0.18 : 0.18]}
          >
            <boxGeometry args={[0.24, 0.46, 0.66]} />
            <meshStandardMaterial color="#1b2027" metalness={0.86} roughness={0.28} />
          </mesh>
        ))}

        {/* Sharp Lower Jaw / Respirator Faceplate */}
        <mesh position={[0, -0.34, 0.56]} rotation={[-0.22, 0, 0]}>
          <boxGeometry args={[0.88, 0.46, 0.62]} />
          <meshStandardMaterial color="#0e1115" metalness={0.85} roughness={0.34} />
        </mesh>

        {/* Recessed Chin Trim Accent */}
        <mesh position={[0, -0.49, 0.84]} rotation={[-0.22, 0, 0]}>
          <boxGeometry args={[0.52, 0.08, 0.1]} />
          <meshStandardMaterial color="#5a7a99" metalness={0.9} roughness={0.22} />
        </mesh>

        {/* Ear-Comm Pods + Steel-Blue Rings + Status LEDs */}
        {[-0.84, 0.84].map((x, idx) => (
          <group key={idx} position={[x, 0.02, -0.05]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.26, 0.3, 0.2, 8]} />
              <meshStandardMaterial color="#1f252c" metalness={0.9} roughness={0.24} />
            </mesh>
            <mesh position={[idx === 0 ? -0.08 : 0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.17, 0.024, 8, 20]} />
              <meshStandardMaterial color="#5a7a99" metalness={0.95} roughness={0.16} />
            </mesh>
            {/* Tiny Crimson Status LED */}
            <mesh position={[idx === 0 ? -0.11 : 0.11, 0.12, 0.1]}>
              <sphereGeometry args={[0.032, 10, 10]} />
              <meshStandardMaterial
                color="#b3121f"
                emissive="#b3121f"
                emissiveIntensity={2.0}
                toneMapped={false}
              />
            </mesh>
          </group>
        ))}

        {/* Comms Antenna Blade (Right Side) */}
        <mesh position={[0.92, 0.58, -0.22]} rotation={[-0.22, 0, -0.08]}>
          <boxGeometry args={[0.04, 0.88, 0.12]} />
          <meshStandardMaterial color="#5a7a99" metalness={0.92} roughness={0.2} />
        </mesh>

        {/* Precision Temple Bolts */}
        {[
          [-0.62, 0.34, 0.44],
          [0.62, 0.34, 0.44],
          [-0.52, -0.28, 0.68],
          [0.52, -0.28, 0.68],
        ].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.036, 0.036, 0.08, 6]} />
            <meshStandardMaterial color="#8fa4ba" metalness={0.96} roughness={0.15} />
          </mesh>
        ))}

        <pointLight
          ref={visorLightRef}
          position={[0, 0.12, 1.15]}
          color="#ffc400"
          intensity={1.9}
          distance={4.5}
        />
      </group>
    </group>
  );
};
