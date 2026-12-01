import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CityScrollScenesProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

export const CityScrollScenes: React.FC<CityScrollScenesProps> = ({
  pointerRef,
  reducedMotion,
}) => {
  const aboutMastRef = useRef<THREE.Group>(null);
  const mapHoloRef = useRef<THREE.Group>(null);
  const logicBreadboardRef = useRef<THREE.Group>(null);
  const skillHoloRef = useRef<THREE.Group>(null);
  const plaqueWallRef = useRef<THREE.Group>(null);
  const beyondPropsRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Group>(null);

  const ledDots = useMemo(
    () => [
      { x: -0.9, color: '#ffc400' },
      { x: -0.45, color: '#5a7a99' },
      { x: 0, color: '#ffc400' },
      { x: 0.45, color: '#b3121f' },
      { x: 0.9, color: '#ffc400' },
    ],
    []
  );

  const skillNodes = useMemo(() => {
    const arr: { pos: [number, number, number]; color: string }[] = [];
    const n = 12;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      arr.push({
        pos: [Math.cos(theta) * r * 1.45, y * 1.45, Math.sin(theta) * r * 1.45],
        color: i % 3 === 0 ? '#ffc400' : i % 3 === 1 ? '#5a7a99' : '#e8e8e8',
      });
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      if (aboutMastRef.current) {
        aboutMastRef.current.rotation.y += dt * 0.28;
      }
      if (mapHoloRef.current) {
        mapHoloRef.current.rotation.y += dt * 0.25;
        mapHoloRef.current.position.y = 0.25 + Math.sin(t * 1.4) * 0.06;
      }
      if (logicBreadboardRef.current) {
        logicBreadboardRef.current.rotation.y = -0.3 + Math.sin(t * 0.55) * 0.28;
        logicBreadboardRef.current.rotation.x = 0.28 + Math.cos(t * 0.45) * 0.07;
      }
      if (skillHoloRef.current) {
        skillHoloRef.current.rotation.y += dt * 0.3 + pointerRef.current.x * dt * 0.35;
        skillHoloRef.current.rotation.x = THREE.MathUtils.damp(
          skillHoloRef.current.rotation.x,
          -pointerRef.current.y * 0.3,
          4,
          dt
        );
      }
      if (plaqueWallRef.current) {
        plaqueWallRef.current.rotation.y = Math.sin(t * 0.4) * 0.14;
      }
      if (beyondPropsRef.current) {
        beyondPropsRef.current.rotation.y += dt * 0.25;
      }
      if (beaconRef.current) {
        beaconRef.current.rotation.y += dt * 0.45;
      }
    }
  });

  return (
    <group>
      {/* 1. ABOUT (z = -9): Rooftop at Night (Parapet + Comms Relay) */}
      <group position={[2.2, -0.5, -9]}>
        <mesh position={[0, -0.85, 0]}>
          <boxGeometry args={[2.8, 0.4, 2.2]} />
          <meshStandardMaterial color="#14181d" metalness={0.55} roughness={0.65} />
        </mesh>
        <group ref={aboutMastRef} position={[0, 0.15, 0]}>
          <mesh>
            <cylinderGeometry args={[0.07, 0.12, 1.9, 8]} />
            <meshStandardMaterial color="#2a323c" metalness={0.88} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.55, 0]} rotation={[0.3, 0, 0]}>
            <torusGeometry args={[0.42, 0.025, 8, 24]} />
            <meshStandardMaterial color="#5a7a99" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 1.0, 0]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshStandardMaterial
              color="#ffc400"
              emissive="#ffc400"
              emissiveIntensity={2.0}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>

      {/* 2. LEADERSHIP (z = -19): Underground Command-Room Holographic Map Table */}
      <group position={[-1.9, -0.4, -19]}>
        {/* Heavy Gunmetal Table Base */}
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[1.45, 1.65, 0.28, 8]} />
          <meshStandardMaterial color="#14181d" metalness={0.82} roughness={0.34} />
        </mesh>
        <mesh position={[0, -0.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.38, 0.03, 8, 32]} />
          <meshStandardMaterial
            color="#ffc400"
            emissive="#ffc400"
            emissiveIntensity={1.4}
            toneMapped={false}
          />
        </mesh>
        {/* Floating Hologram City Blocks Table Projection */}
        <group ref={mapHoloRef} position={[0, 0.25, 0]}>
          {[
            [-0.45, 0.18, -0.2, 0.22, 0.55, 0.22],
            [0.05, 0.34, 0.1, 0.28, 0.85, 0.28],
            [0.52, 0.16, -0.15, 0.2, 0.48, 0.2],
            [-0.18, 0.14, 0.45, 0.2, 0.42, 0.2],
          ].map(([x, y, z, w, h, d], idx) => (
            <mesh key={idx} position={[x, y, z]}>
              <boxGeometry args={[w, h, d]} />
              <meshBasicMaterial
                color={idx === 1 ? '#ffc400' : '#5a7a99'}
                wireframe
                transparent
                opacity={0.8}
              />
            </mesh>
          ))}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.15, 0.015, 8, 40]} />
            <meshBasicMaterial color="#ffc400" transparent opacity={0.6} />
          </mesh>
        </group>
      </group>

      {/* 3. PROJECTS (z = -30): Workshop Wall + LOGICLAB Glowing Breadboard Hologram */}
      <group position={[1.95, 0, -30]}>
        {/* Workshop Blueprint Wall */}
        <mesh position={[0.4, 0.1, -1.2]}>
          <boxGeometry args={[3.4, 2.2, 0.12]} />
          <meshStandardMaterial color="#0d1014" metalness={0.7} roughness={0.4} />
        </mesh>
        <mesh position={[-0.75, 0.65, -0.95]}>
          <planeGeometry args={[1.0, 0.65]} />
          <meshBasicMaterial color="#5a7a99" wireframe transparent opacity={0.45} />
        </mesh>
        <mesh position={[0.95, -0.45, -0.95]}>
          <planeGeometry args={[1.0, 0.65]} />
          <meshBasicMaterial color="#ffc400" wireframe transparent opacity={0.45} />
        </mesh>

        {/* LOGICLAB Glowing Breadboard Hologram */}
        <group ref={logicBreadboardRef} rotation={[0.28, -0.35, 0]}>
          <mesh>
            <boxGeometry args={[2.45, 0.16, 1.38]} />
            <meshStandardMaterial
              color="#14181d"
              metalness={0.75}
              roughness={0.28}
              emissive="#5a7a99"
              emissiveIntensity={0.22}
            />
          </mesh>
          <mesh position={[0, 0.09, 0]}>
            <boxGeometry args={[2.5, 0.02, 1.42]} />
            <meshBasicMaterial color="#ffc400" wireframe transparent opacity={0.45} />
          </mesh>
          {/* DIP IC */}
          <mesh position={[0, 0.14, 0]}>
            <boxGeometry args={[0.88, 0.12, 0.4]} />
            <meshStandardMaterial color="#07080a" metalness={0.85} roughness={0.2} />
          </mesh>
          {/* Glowing LEDs */}
          {ledDots.map((led, idx) => (
            <mesh key={idx} position={[led.x, 0.18, -0.42]}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshStandardMaterial
                color={led.color}
                emissive={led.color}
                emissiveIntensity={2.0}
                toneMapped={false}
              />
            </mesh>
          ))}
          {/* Jumper Wire Arch */}
          <mesh position={[0.25, 0.16, 0.36]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.4, 0.024, 8, 20, Math.PI]} />
            <meshStandardMaterial
              color="#ffc400"
              emissive="#ffc400"
              emissiveIntensity={1.2}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>

      {/* 4. SKILLS (z = -41): Rotating Hologram Sphere of Skill Nodes */}
      <group ref={skillHoloRef} position={[-1.85, 0.1, -41]}>
        <mesh>
          <icosahedronGeometry args={[1.38, 2]} />
          <meshBasicMaterial color="#5a7a99" wireframe transparent opacity={0.32} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.82, 1]} />
          <meshBasicMaterial color="#ffc400" wireframe transparent opacity={0.4} />
        </mesh>
        {skillNodes.map((n, idx) => (
          <mesh key={idx} position={n.pos}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshStandardMaterial
              color={n.color}
              emissive={n.color}
              emissiveIntensity={1.5}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>

      {/* 5. ACHIEVEMENTS (z = -51): Trophy-Wall of Metallic Plaques */}
      <group ref={plaqueWallRef} position={[1.85, 0, -51]}>
        <mesh position={[0, 0, -0.25]}>
          <boxGeometry args={[3.2, 2.1, 0.16]} />
          <meshStandardMaterial color="#101318" metalness={0.82} roughness={0.38} />
        </mesh>
        {[-0.95, 0, 0.95].map((px, i) => (
          <group key={i} position={[px, i === 1 ? 0.25 : -0.1, 0]}>
            <mesh>
              <boxGeometry args={[0.68, 0.88, 0.08]} />
              <meshStandardMaterial color="#1f252c" metalness={0.94} roughness={0.18} />
            </mesh>
            <mesh position={[0, 0.24, 0.06]}>
              <octahedronGeometry args={[0.14, 0]} />
              <meshStandardMaterial
                color="#ffc400"
                emissive="#ffc400"
                emissiveIntensity={1.6}
                toneMapped={false}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* 6. BEYOND CODE (z = -61): Glossy Dark Gym / Football / Running Props */}
      <group ref={beyondPropsRef} position={[-1.75, -0.1, -61]}>
        {/* Dark Glossy Football */}
        <group position={[-0.85, 0.42, 0]}>
          <mesh>
            <icosahedronGeometry args={[0.42, 1]} />
            <meshStandardMaterial color="#14181d" metalness={0.65} roughness={0.2} />
          </mesh>
          <mesh scale={1.015}>
            <icosahedronGeometry args={[0.42, 0]} />
            <meshBasicMaterial color="#ffc400" wireframe />
          </mesh>
        </group>

        {/* Heavy Steel Dumbbell */}
        <group position={[0.85, 0.35, 0.15]} rotation={[0, 0, 0.4]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.055, 0.055, 0.88, 10]} />
            <meshStandardMaterial color="#5a7a99" metalness={0.95} roughness={0.18} />
          </mesh>
          {[-0.38, 0.38].map((x) => (
            <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.24, 0.24, 0.14, 8]} />
              <meshStandardMaterial color="#14181d" metalness={0.85} roughness={0.25} />
            </mesh>
          ))}
        </group>

        {/* Sleek Dark/Yellow Running Shoe Prop */}
        <group position={[0, -0.58, 0.2]} rotation={[0.08, -0.35, 0]}>
          <mesh position={[0, -0.14, 0]}>
            <boxGeometry args={[1.15, 0.14, 0.44]} />
            <meshStandardMaterial
              color="#ffc400"
              emissive="#ffc400"
              emissiveIntensity={0.4}
              roughness={0.25}
              metalness={0.4}
            />
          </mesh>
          <mesh position={[-0.1, 0.07, 0]} rotation={[0, 0, -0.14]}>
            <capsuleGeometry args={[0.2, 0.54, 6, 12]} />
            <meshStandardMaterial color="#14181d" metalness={0.7} roughness={0.22} />
          </mesh>
        </group>
      </group>

      {/* 7. CONTACT (z = -71): Glowing Signal Beacon */}
      <group ref={beaconRef} position={[0, -0.25, -71]}>
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.35, 0.65, 1.4, 8]} />
          <meshStandardMaterial color="#14181d" metalness={0.88} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.55, 0]}>
          <octahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial
            color="#ffc400"
            emissive="#ffc400"
            emissiveIntensity={2.3}
            toneMapped={false}
          />
        </mesh>
        {[0.85, 1.35, 1.85].map((r, i) => (
          <mesh key={r} position={[0, 0.55 + i * 0.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r, 0.022, 8, 36]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#ffc400' : '#5a7a99'}
              emissive={i % 2 === 0 ? '#ffc400' : '#5a7a99'}
              emissiveIntensity={1.6}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};
