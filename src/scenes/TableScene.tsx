import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { useSpring, a } from '@react-spring/three';

function Candle({ position, scale = 0.08 }: { position: [number, number, number], scale?: number }) {
  const gltf = useGLTF('/models/candle.glb', true);
  const clonedScene = useMemo(() => gltf?.scene ? gltf.scene.clone() : null, [gltf]);
  const lightRef = useRef<THREE.PointLight>(null);
  
  useFrame((state) => {
    if (lightRef.current) {
      lightRef.current.intensity = 2.5 + Math.sin(state.clock.elapsedTime * 4) * 0.5;
    }
  });

  const { springScale } = useSpring({
    from: { springScale: [0, 0, 0] },
    to: { springScale: [scale, scale, scale] },
    config: { mass: 1, tension: 120, friction: 14 },
    delay: 400,
  });

  return (
    <group position={position}>
      <a.group scale={springScale as any}>
        {clonedScene ? (
          <primitive object={clonedScene} />
        ) : (
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.4, 32]} />
            <meshStandardMaterial color="#f5f5dc" />
          </mesh>
        )}
        {/* Flame */}
        <pointLight
          ref={lightRef}
          position={[0, 0.4, 0]}
          color="#ff9944"
          intensity={3.0}
          distance={8}
          decay={2}
        />
        <mesh position={[0, 0.38, 0]}>
          <sphereGeometry args={[0.015, 16, 16]} />
          <meshStandardMaterial emissive="#ff6600" emissiveIntensity={5} color="#ffaa00" />
        </mesh>
      </a.group>
    </group>
  );
}

function WineGlass({ position, scale = 0.15 }: { position: [number, number, number], scale?: number }) {
  const gltf = useGLTF('/models/wine_glass.glb', true);
  const clonedScene = useMemo(() => gltf?.scene ? gltf.scene.clone() : null, [gltf]);
  const { springScale } = useSpring({
    from: { springScale: [0, 0, 0] },
    to: { springScale: [scale, scale, scale] },
    delay: 600,
  });

  return (
    <a.group position={position} scale={springScale as any}>
      {clonedScene ? (
        <primitive object={clonedScene} />
      ) : (
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.07, 0.03, 0.4, 32, 1, true]} />
          <meshPhysicalMaterial transparent opacity={0.3} roughness={0} transmission={1} thickness={0.5} color="white" side={THREE.DoubleSide} />
        </mesh>
      )}
    </a.group>
  );
}

function Plate({ position, scale = 0.3 }: { position: [number, number, number], scale?: number }) {
  const gltf = useGLTF('/models/plate.glb', true);
  const clonedScene = useMemo(() => gltf?.scene ? gltf.scene.clone() : null, [gltf]);
  const { springScale } = useSpring({
    from: { springScale: [0, 0, 0] },
    to: { springScale: [scale, scale, scale] },
    delay: 800,
  });

  return (
    <a.group position={position} scale={springScale as any}>
      {clonedScene ? (
        <primitive object={clonedScene} />
      ) : (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.18, 0.02, 64]} />
          <meshStandardMaterial color="#eeeeee" roughness={0.3} />
        </mesh>
      )}
    </a.group>
  );
}

function Cutlery({ position, scale = 0.12 }: { position: [number, number, number], scale?: number }) {
  const gltf = useGLTF('/models/cutlery.glb', true);
  const clonedScene = useMemo(() => gltf?.scene ? gltf.scene.clone() : null, [gltf]);
  const { springScale } = useSpring({
    from: { springScale: [0, 0, 0] },
    to: { springScale: [scale, scale, scale] },
    delay: 1000,
  });

  return (
    <a.group position={position} scale={springScale as any} rotation={[0, 0, -0.1]}>
      {clonedScene ? (
        <primitive object={clonedScene} />
      ) : (
        <mesh scale={[0.02, 0.15, 0.01]}>
          <boxGeometry />
          <meshStandardMaterial color="silver" metalness={0.8} roughness={0.2} />
        </mesh>
      )}
    </a.group>
  );
}

function Table() {
  const gltf = useGLTF('/models/dining_table.glb', true);
  const clonedScene = useMemo(() => gltf?.scene ? gltf.scene.clone() : null, [gltf]);
  const { springScale } = useSpring({
    from: { springScale: [0, 0, 0] },
    to: { springScale: [1, 1, 1] },
    delay: 200,
  });

  return (
    <a.group scale={springScale as any}>
      {clonedScene ? (
        <primitive object={clonedScene} />
      ) : (
        <group>
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[1, 1, 0.1, 64]} />
            <meshStandardMaterial color="#2d1a0e" roughness={0.7} />
          </mesh>
          <mesh position={[0, -0.5, 0]}>
            <cylinderGeometry args={[0.1, 0.3, 0.9, 32]} />
            <meshStandardMaterial color="#1a0a00" roughness={0.8} />
          </mesh>
        </group>
      )}
    </a.group>
  );
}

export default function TableScene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <OrbitControls target={[0, 0.5, 0]} enableZoom={false} enablePan={false} enableRotate={false} />
      <fogExp2 attach="fog" color="#1a0a00" density={0.04} />
      
      <ambientLight color="#ffffff" intensity={2.0} />
      <directionalLight position={[0, 5, 2]} intensity={1.5} color="#ffffff" castShadow />
      <spotLight position={[5, 10, 5]} angle={0.15} penumbra={1} intensity={2} color="#f5d49a" />

      <Table />
      
      {/* Table Top objects */}
      <group position={[0, 0, 0]}>
        <Candle position={[-0.5, 0.76, -0.2]} />
        <Candle position={[0.5, 0.76, -0.2]} />
        <WineGlass position={[-0.25, 0.76, 0.1]} />
        <Plate position={[0.2, 0.76, 0.1]} />
        <Cutlery position={[0.45, 0.76, 0.1]} />
      </group>
    </group>
  );
}

// Preload assets
useGLTF.preload('/models/dining_table.glb');
useGLTF.preload('/models/candle.glb');
useGLTF.preload('/models/wine_glass.glb');
useGLTF.preload('/models/cutlery.glb');
useGLTF.preload('/models/plate.glb');
