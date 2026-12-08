import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion, useWebGLSupport } from '../hooks/useReducedMotion';

interface SceneCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  introComplete: boolean;
}

interface SculptureProps {
  scrollProgressRef: React.MutableRefObject<number>;
  introComplete: boolean;
}

function DigitalSculpture({ scrollProgressRef, introComplete }: SculptureProps) {
  const groupRef = useRef<THREE.Group>(null);
  const glassRef = useRef<THREE.Mesh>(null);
  const metalCoreRef = useRef<THREE.Mesh>(null);
  const cobaltRingRef = useRef<THREE.Mesh>(null);
  const limeRingRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const scaleRef = useRef(0.35);

  const particlePositions = useMemo(() => {
    const count = 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.4 + ((i * 67) % 100) / 26;
      const theta = ((i * 137.5) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - 2 * ((i + 0.5) / count));
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    const scroll = scrollProgressRef.current;
    const t = state.clock.getElapsedTime();

    // Start centered behind logo during intro, then emerge into right-side Hero composition
    const targetScale = introComplete ? 1 : 0.62;
    scaleRef.current = THREE.MathUtils.lerp(scaleRef.current, targetScale, Math.min(1, delta * 3.0));

    if (groupRef.current) {
      const introX = introComplete ? 1.85 : 0;
      const scrollX = THREE.MathUtils.lerp(introX, -1.45, Math.min(1, scroll * 1.35));
      const targetX = scrollX + state.pointer.x * 0.24;
      const targetY = THREE.MathUtils.lerp(0.08, -0.32, scroll) + state.pointer.y * 0.18;
      const targetZ = introComplete
        ? THREE.MathUtils.lerp(0, -1.15, Math.sin(scroll * Math.PI))
        : -1.4;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.055);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.055);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.055);
      groupRef.current.scale.setScalar(scaleRef.current);
    }

    if (glassRef.current) {
      glassRef.current.rotation.y = t * 0.16 + scroll * Math.PI * 2.2;
      glassRef.current.rotation.x = t * 0.09 + scroll * Math.PI * 1.05;
    }

    if (metalCoreRef.current) {
      metalCoreRef.current.rotation.y = -t * 0.22 - scroll * Math.PI * 1.9;
      metalCoreRef.current.rotation.z = t * 0.11 + scroll * 1.4;
    }

    if (cobaltRingRef.current) {
      cobaltRingRef.current.rotation.x = Math.PI / 3.2 + scroll * 1.65 + Math.sin(t * 0.45) * 0.08;
      cobaltRingRef.current.rotation.y = t * 0.2 + scroll * 2.1;
    }

    if (limeRingRef.current) {
      limeRingRef.current.rotation.x = -Math.PI / 4 - scroll * 1.35;
      limeRingRef.current.rotation.z = -t * 0.16 - scroll * 1.75;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.025 + scroll * 0.75;
      particlesRef.current.rotation.x = scroll * 0.35;
    }
  });

  return (
    <>
      <fog attach="fog" args={['#030407', 5.5, 14]} />
      <ambientLight intensity={0.35} color="#9299AA" />
      <directionalLight position={[4, 6, 5]} intensity={1.3} color="#F5F7FF" />
      <pointLight position={[-3.5, 2.5, 3]} intensity={3.2} color="#1558C9" distance={12} />
      <pointLight position={[3, -2.5, 2.5]} intensity={1.5} color="#D4FF24" distance={10} />
      <pointLight position={[0, 3.5, -2]} intensity={2.2} color="#1558C9" distance={12} />

      <group ref={groupRef} position={[0, 0.08, -1.4]}>
        <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.32}>
          {/* Dark Metallic Inner Prism */}
          <mesh ref={metalCoreRef}>
            <octahedronGeometry args={[0.88, 0]} />
            <meshStandardMaterial
              color="#0B0F18"
              metalness={0.92}
              roughness={0.2}
              emissive="#0B2255"
              emissiveIntensity={0.55}
              flatShading
            />
          </mesh>

          {/* Electric Cobalt Blue Glass Outer Sculpture */}
          <mesh ref={glassRef}>
            <icosahedronGeometry args={[1.42, 1]} />
            <meshPhysicalMaterial
              color="#1558C9"
              roughness={0.14}
              metalness={0.18}
              transmission={0.62}
              thickness={0.85}
              clearcoat={1}
              clearcoatRoughness={0.1}
              ior={1.45}
              transparent
              opacity={0.78}
              flatShading
            />
          </mesh>

          {/* Cobalt Wireframe Cage */}
          <mesh rotation={[0.4, 0.2, 0]}>
            <icosahedronGeometry args={[1.64, 1]} />
            <meshBasicMaterial color="#1558C9" wireframe transparent opacity={0.36} />
          </mesh>

          {/* Primary Cobalt Orbital Ring */}
          <mesh ref={cobaltRingRef}>
            <torusGeometry args={[2.08, 0.015, 12, 96]} />
            <meshBasicMaterial color="#1558C9" transparent opacity={0.62} />
          </mesh>

          {/* Acid Lime Precision Detail Ring */}
          <mesh ref={limeRingRef}>
            <torusGeometry args={[2.36, 0.01, 12, 96]} />
            <meshBasicMaterial color="#D4FF24" transparent opacity={0.42} />
          </mesh>
        </Float>
      </group>

      {/* Sparse Floating Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.026} color="#1558C9" transparent opacity={0.65} sizeAttenuation />
      </points>
    </>
  );
}

export const SceneCanvas: React.FC<SceneCanvasProps> = ({ scrollProgressRef, introComplete }) => {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();

  if (reducedMotion || !webglSupported) {
    return (
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -right-24 top-16 h-[28rem] w-[28rem] rounded-full bg-[#1558C9]/18 blur-[130px]" />
        <div className="absolute -left-24 bottom-20 h-96 w-96 rounded-full bg-[#D4FF24]/6 blur-[140px]" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <DigitalSculpture scrollProgressRef={scrollProgressRef} introComplete={introComplete} />
      </Canvas>
    </div>
  );
};
