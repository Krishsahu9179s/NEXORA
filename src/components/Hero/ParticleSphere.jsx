import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function ParticleBall() {
  const ref = useRef();

  const particles = useMemo(() => {
    const count = 12000;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const r = 2;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] =
        r * Math.sin(phi) * Math.cos(theta);

      positions[i * 3 + 1] =
        r * Math.sin(phi) * Math.sin(theta);

      positions[i * 3 + 2] =
        r * Math.cos(phi);
    }

    return positions;
  }, []);

  useFrame(({ clock, mouse }) => {

    ref.current.rotation.y =
      clock.elapsedTime * 0.08;

    ref.current.rotation.x =
      mouse.y * 0.2;

    ref.current.rotation.z =
      mouse.x * 0.2;

    ref.current.position.y =
      Math.sin(clock.elapsedTime) * 0.15;
  });

  return (
    <Points
      ref={ref}
      positions={particles}
      stride={3}
    >
      <PointMaterial
        transparent
        color="#dff4ff"
        size={0.03}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

export default function ParticleSphere() {
  return (
    <div className="particle-sphere">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={1} />

        <ParticleBall />
      </Canvas>
    </div>
  );
}