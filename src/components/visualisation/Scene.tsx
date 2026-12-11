'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

export default function Scene({ children }: { children?: React.ReactNode }) {
  return (
    <section
      className="scene-container"
      style={{ width: '100%', height: '500px' }}
    >
      <Canvas camera={{ position: [4, 4, 6], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <OrbitControls />

        {children}
      </Canvas>
    </section>
  );
}
