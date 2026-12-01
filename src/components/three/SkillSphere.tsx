import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SkillSphereProps {
  skills: readonly string[];
  reducedMotion: boolean;
  dpr: number;
  isSoftwareGl: boolean;
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

function createSkillLabelTexture(label: string, highlighted: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const padX = 24;
  const boxW = canvas.width - padX * 2;
  const boxH = 82;
  const boxY = (canvas.height - boxH) / 2;
  const cut = 18;

  ctx.beginPath();
  ctx.moveTo(padX + cut, boxY);
  ctx.lineTo(padX + boxW, boxY);
  ctx.lineTo(padX + boxW, boxY + boxH - cut);
  ctx.lineTo(padX + boxW - cut, boxY + boxH);
  ctx.lineTo(padX, boxY + boxH);
  ctx.lineTo(padX, boxY + cut);
  ctx.closePath();

  ctx.fillStyle = highlighted ? '#ffc400' : 'rgba(20, 24, 29, 0.92)';
  ctx.fill();
  ctx.lineWidth = highlighted ? 4 : 2.5;
  ctx.strokeStyle = highlighted ? '#ffffff' : '#5a7a99';
  ctx.stroke();

  ctx.font = '700 30px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = highlighted ? '#07080a' : '#e8e8e8';
  ctx.fillText(label.toUpperCase(), canvas.width / 2, canvas.height / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

const NODE_COLORS = ['#ffc400', '#5a7a99', '#e8e8e8', '#b3121f'];

interface SkillNodeProps {
  skill: string;
  color: string;
  position: [number, number, number];
  highlighted: boolean;
  onHover: (skill: string | null) => void;
  onClick: (skill: string) => void;
}

const SkillNode: React.FC<SkillNodeProps> = ({
  skill,
  color,
  position,
  highlighted,
  onHover,
  onClick,
}) => {
  const texture = useMemo(
    () => createSkillLabelTexture(skill, highlighted),
    [skill, highlighted]
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return (
    <group position={position}>
      <mesh>
        <octahedronGeometry args={[highlighted ? 0.11 : 0.075, 0]} />
        <meshStandardMaterial
          color={highlighted ? '#ffc400' : color}
          emissive={highlighted ? '#ffc400' : color}
          emissiveIntensity={highlighted ? 1.5 : 0.35}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <sprite
        position={[0, 0.23, 0]}
        scale={highlighted ? [1.75, 0.44, 1] : [1.45, 0.36, 1]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(skill);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          onHover(null);
          document.body.style.cursor = '';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick(skill);
        }}
      >
        <spriteMaterial map={texture} transparent depthWrite={false} />
      </sprite>
    </group>
  );
};

interface SphereRigProps {
  skills: readonly string[];
  dragDeltaRef: React.MutableRefObject<{ x: number; y: number; dragging: boolean }>;
  hoveredSkill: string | null;
  selectedSkill: string | null;
  onHoverSkill: (skill: string | null) => void;
  onSelectSkill: (skill: string) => void;
  reducedMotion: boolean;
}

const SphereRig: React.FC<SphereRigProps> = ({
  skills,
  dragDeltaRef,
  hoveredSkill,
  selectedSkill,
  onHoverSkill,
  onSelectSkill,
  reducedMotion,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const velocityRef = useRef({ x: 0, y: 0 });

  const nodes = useMemo(() => {
    const n = skills.length;
    const radius = 2.25;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return skills.map((skill, i) => {
      const y = 1 - (i / Math.max(1, n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      return {
        skill,
        color: NODE_COLORS[i % NODE_COLORS.length],
        position: [x * radius, y * radius, z * radius] as [number, number, number],
      };
    });
  }, [skills]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!groupRef.current) return;

    if (dragDeltaRef.current.dragging) {
      velocityRef.current.y = dragDeltaRef.current.x * 0.008;
      velocityRef.current.x = dragDeltaRef.current.y * 0.008;
      dragDeltaRef.current.x = 0;
      dragDeltaRef.current.y = 0;
    } else {
      velocityRef.current.x *= 0.93;
      velocityRef.current.y *= 0.93;
      if (!reducedMotion && !hoveredSkill) {
        groupRef.current.rotation.y += dt * 0.22;
      }
    }

    groupRef.current.rotation.y += velocityRef.current.y;
    groupRef.current.rotation.x = THREE.MathUtils.clamp(
      groupRef.current.rotation.x + velocityRef.current.x,
      -0.85,
      0.85
    );
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.65, 2]} />
        <meshBasicMaterial color="#5a7a99" wireframe transparent opacity={0.26} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshBasicMaterial color="#ffc400" wireframe transparent opacity={0.3} />
      </mesh>

      {nodes.map((node) => {
        const isHighlighted = hoveredSkill === node.skill || selectedSkill === node.skill;
        return (
          <SkillNode
            key={node.skill}
            skill={node.skill}
            color={node.color}
            position={node.position}
            highlighted={isHighlighted}
            onHover={onHoverSkill}
            onClick={onSelectSkill}
          />
        );
      })}
    </group>
  );
};

export const SkillSphere: React.FC<SkillSphereProps> = ({
  skills,
  reducedMotion,
  dpr,
  isSoftwareGl,
  selectedSkill,
  onSelectSkill,
}) => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const dragDeltaRef = useRef({ x: 0, y: 0, dragging: false });
  const lastPointerRef = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragDeltaRef.current.dragging = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragDeltaRef.current.dragging) return;
    dragDeltaRef.current.x += e.clientX - lastPointerRef.current.x;
    dragDeltaRef.current.y += e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragDeltaRef.current.dragging = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  const activeLabel = hoveredSkill || selectedSkill;

  return (
    <div className="relative flex flex-col items-center">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative h-[380px] w-full cursor-grab touch-none select-none active:cursor-grabbing sm:h-[440px]"
        aria-label="Interactive 3D skill sphere. Drag to rotate, hover or click a skill to highlight."
      >
        <Canvas
          dpr={dpr}
          camera={{ position: [0, 0, 5.6], fov: 46 }}
          gl={{ antialias: !isSoftwareGl, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.9} />
          <pointLight position={[5, 5, 5]} intensity={1.6} color="#ffc400" />
          <pointLight position={[-5, -4, 3]} intensity={1.1} color="#5a7a99" />
          <SphereRig
            skills={skills}
            dragDeltaRef={dragDeltaRef}
            hoveredSkill={hoveredSkill}
            selectedSkill={selectedSkill}
            onHoverSkill={setHoveredSkill}
            onSelectSkill={(s) => onSelectSkill(selectedSkill === s ? null : s)}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-3 font-mono text-xs text-[#9ba8b5]">
        <span>DRAG TO ROTATE HOLOGRAM</span>
        <span aria-hidden="true">·</span>
        <span className={activeLabel ? 'text-[#ffc400]' : 'text-[#9ba8b5]'}>
          {activeLabel ? `ACTIVE NODE: ${activeLabel.toUpperCase()}` : 'SELECT A SKILL NODE'}
        </span>
      </div>
    </div>
  );
};
