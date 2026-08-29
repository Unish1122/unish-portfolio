"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { PIPELINE_STAGES } from "@/data/pipelineStages";

const SIGNAL = new THREE.Color("#5b8def");
const HOVER = new THREE.Color("#7aaaf4"); // Phase 2 — hover tint (slightly brighter signal)
const AMBER = new THREE.Color("#e0a552");
const DIM = new THREE.Color("#333b4c");

function buildCurve() {
  const n = PIPELINE_STAGES.length;
  const points: THREE.Vector3[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const x = (t - 0.5) * 16;
    const z = Math.sin(t * Math.PI * 2.4) * 1.6;
    const y = Math.cos(t * Math.PI * 1.6) * 0.6;
    points.push(new THREE.Vector3(x, y, z));
  }
  return { curve: new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.4), points };
}

// Phase 6 — slightly varied Y offset per node index to give each stage a distinct feel
function getCameraOffset(index: number): THREE.Vector3 {
  const offsets = [
    new THREE.Vector3(0.6, 1.4, 4.2),
    new THREE.Vector3(0.4, 1.5, 4.0),
    new THREE.Vector3(0.7, 1.3, 4.3),
    new THREE.Vector3(0.5, 1.6, 4.1),
    new THREE.Vector3(0.6, 1.4, 4.2),
    new THREE.Vector3(0.3, 1.5, 4.4),
    new THREE.Vector3(0.7, 1.3, 4.0),
    new THREE.Vector3(0.5, 1.4, 4.2),
    new THREE.Vector3(0.6, 1.5, 4.1),
  ];
  return offsets[index] ?? new THREE.Vector3(0.6, 1.4, 4.2);
}

function CameraRig({ activeIndex, points }: { activeIndex: number; points: THREE.Vector3[] }) {
  const { camera } = useThree();
  const lookTarget = useRef(new THREE.Vector3());
  const desiredPos = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const node = points[activeIndex];
    if (!node) return;

    // Phase 6 — per-stage camera offset for subtle variation
    const offset = getCameraOffset(activeIndex);
    desiredPos.current.set(
      node.x + offset.x,
      node.y + offset.y,
      // Phase 6 — clamp Z minimum to avoid clipping geometry
      Math.max(3.0, node.z + offset.z)
    );

    // Phase 6 — slightly increased lerp factor for snappier feel while still smooth
    const alpha = Math.min(1, delta * 2.6);
    camera.position.lerp(desiredPos.current, alpha);
    lookTarget.current.lerp(node, alpha);
    camera.lookAt(lookTarget.current);
  });

  return null;
}

function Nodes({
  points,
  activeIndex,
  reduced,
  onNodeClick,
}: {
  points: THREE.Vector3[];
  activeIndex: number;
  reduced: boolean;
  onNodeClick?: (i: number) => void;
}) {
  // Phase 2 — hovered index tracked locally to PipelineScene, no external state
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const detail = reduced ? 0 : 1;

  const handlePointerOver = useCallback((i: number) => {
    if (!reduced) {
      setHoveredIndex(i);
      document.body.style.cursor = "pointer";
    }
  }, [reduced]);

  const handlePointerOut = useCallback(() => {
    setHoveredIndex(null);
    document.body.style.cursor = "";
  }, []);

  const handleClick = useCallback((i: number) => {
    onNodeClick?.(i);
  }, [onNodeClick]);

  return (
    <>
      {points.map((p, i) => {
        const isActive = i === activeIndex;
        const isHovered = i === hoveredIndex && !isActive;

        // Phase 2 — hover gets a slightly brighter, slightly larger non-active node
        const scale = isActive ? 0.42 : isHovered ? 0.29 : 0.22;
        const color = isActive ? SIGNAL : isHovered ? HOVER : DIM;
        const emissiveIntensity = isActive ? 0.9 : isHovered ? 0.45 : 0.15;

        return (
          <group key={PIPELINE_STAGES[i].key} position={p}>
            <mesh
              scale={scale}
              onPointerOver={() => handlePointerOver(i)}
              onPointerOut={handlePointerOut}
              onClick={() => handleClick(i)}
            >
              <icosahedronGeometry args={[1, detail]} />
              <meshStandardMaterial
                color={color}
                emissive={isActive ? SIGNAL : isHovered ? HOVER : DIM}
                emissiveIntensity={emissiveIntensity}
                roughness={0.35}
                metalness={0.4}
              />
            </mesh>
            {isActive && !reduced && (
              <pointLight color={AMBER} intensity={8} distance={4} decay={2} />
            )}
          </group>
        );
      })}
    </>
  );
}

function Trace({ curve, reduced }: { curve: THREE.CatmullRomCurve3; reduced: boolean }) {
  const geometry = useMemo(
    () => new THREE.TubeGeometry(curve, reduced ? 60 : 160, 0.026, reduced ? 5 : 8, false),
    [curve, reduced]
  );
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color="#2a3040"
        emissive={SIGNAL}
        emissiveIntensity={0.18}
        roughness={0.6}
        metalness={0.2}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

function Scene({
  activeIndex,
  reduced,
  onNodeClick,
}: {
  activeIndex: number;
  reduced: boolean;
  onNodeClick?: (i: number) => void;
}) {
  const { curve, points } = useMemo(() => buildCurve(), []);
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={0.6} color="#c7d2e6" />
      <CameraRig activeIndex={activeIndex} points={points} />
      <Trace curve={curve} reduced={reduced} />
      <Nodes points={points} activeIndex={activeIndex} reduced={reduced} onNodeClick={onNodeClick} />
    </>
  );
}

export default function PipelineScene({
  activeIndex,
  reduced,
  onNodeClick,
}: {
  activeIndex: number;
  reduced: boolean;
  onNodeClick?: (i: number) => void;
}) {
  return (
    <Canvas
      dpr={reduced ? 1 : [1, 1.75]}
      gl={{ antialias: !reduced, alpha: true }}
      camera={{ fov: 45, position: [0, 1.4, 6] }}
      aria-hidden="true"
    >
      <Scene activeIndex={activeIndex} reduced={reduced} onNodeClick={onNodeClick} />
    </Canvas>
  );
}
