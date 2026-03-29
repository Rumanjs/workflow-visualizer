import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { ParticleSystem } from './ParticleSystem';
import type { FormationType } from '@/types';

interface ParticleSceneProps {
  particleCount: number;
  formation: FormationType;
  simSpeed: number;
  glowIntensity: number;
  isPlaying: boolean;
}

export function ParticleScene({
  particleCount,
  formation,
  simSpeed,
  glowIntensity,
  isPlaying,
}: ParticleSceneProps) {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00ff41" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00ff41" />
        
        <ParticleSystem
          particleCount={particleCount}
          formation={formation}
          simSpeed={simSpeed}
          glowIntensity={glowIntensity}
          isPlaying={isPlaying}
        />
        
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          enableRotate={true}
          minDistance={5}
          maxDistance={20}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
}
