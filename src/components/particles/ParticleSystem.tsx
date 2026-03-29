import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { FormationType } from '@/types';

interface ParticleSystemProps {
  particleCount: number;
  formation: FormationType;
  simSpeed: number;
  glowIntensity: number;
  isPlaying: boolean;
}

// Generate positions for different formations
const generateSpherePositions = (count: number): Float32Array => {
  const positions = new Float32Array(count * 3);
  const radius = 3;
  
  for (let i = 0; i < count; i++) {
    const phi = Math.acos(-1 + (2 * i) / count);
    const theta = Math.sqrt(count * Math.PI) * phi;
    
    positions[i * 3] = radius * Math.cos(theta) * Math.sin(phi);
    positions[i * 3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  
  return positions;
};

const generateCubePositions = (count: number): Float32Array => {
  const positions = new Float32Array(count * 3);
  const side = Math.ceil(Math.cbrt(count));
  const spacing = 6 / side;
  const offset = -3 + spacing / 2;
  
  for (let i = 0; i < count; i++) {
    const x = i % side;
    const y = Math.floor(i / side) % side;
    const z = Math.floor(i / (side * side));
    
    positions[i * 3] = offset + x * spacing;
    positions[i * 3 + 1] = offset + y * spacing;
    positions[i * 3 + 2] = offset + z * spacing;
  }
  
  return positions;
};

const generateHelixPositions = (count: number): Float32Array => {
  const positions = new Float32Array(count * 3);
  const radius = 2.5;
  const height = 6;
  const turns = 3;
  
  for (let i = 0; i < count; i++) {
    const t = i / count;
    const angle = t * Math.PI * 2 * turns;
    const y = (t - 0.5) * height;
    
    // Double helix - alternate between two strands
    const strand = i % 2 === 0 ? 0 : Math.PI;
    
    positions[i * 3] = radius * Math.cos(angle + strand);
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = radius * Math.sin(angle + strand);
  }
  
  return positions;
};

const generateDonutPositions = (count: number): Float32Array => {
  const positions = new Float32Array(count * 3);
  const majorRadius = 3;
  const minorRadius = 1;
  
  for (let i = 0; i < count; i++) {
    const u = (i / count) * Math.PI * 2;
    const v = ((i * 137.5) % (Math.PI * 2));
    
    positions[i * 3] = (majorRadius + minorRadius * Math.cos(v)) * Math.cos(u);
    positions[i * 3 + 1] = minorRadius * Math.sin(v);
    positions[i * 3 + 2] = (majorRadius + minorRadius * Math.cos(v)) * Math.sin(u);
  }
  
  return positions;
};

const getFormationPositions = (formation: FormationType, count: number): Float32Array => {
  switch (formation) {
    case 'sphere':
      return generateSpherePositions(count);
    case 'cube':
      return generateCubePositions(count);
    case 'helix':
      return generateHelixPositions(count);
    case 'donut':
      return generateDonutPositions(count);
    default:
      return generateSpherePositions(count);
  }
};

export function ParticleSystem({
  particleCount,
  formation,
  simSpeed,
  glowIntensity,
  isPlaying,
}: ParticleSystemProps) {
  const meshRef = useRef<THREE.Points>(null);
  const { viewport, mouse } = useThree();
  
  // Generate target positions for current formation
  const targetPositions = useMemo(() => {
    return getFormationPositions(formation, particleCount);
  }, [formation, particleCount]);
  
  // Create geometry with current positions
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    
    // Initialize with sphere positions
    const initialPositions = generateSpherePositions(particleCount);
    positions.set(initialPositions);
    
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    // Add size attribute for varying particle sizes
    const sizes = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      sizes[i] = Math.random() * 0.05 + 0.02;
    }
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    return geo;
  }, [particleCount]);
  
  // Create shader material for glow effect
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uGlowIntensity: { value: glowIntensity },
        uColor: { value: new THREE.Color(0x00ff41) },
      },
      vertexShader: `
        attribute float size;
        varying float vAlpha;
        uniform float uTime;
        
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
          
          // Fade based on depth
          vAlpha = 1.0 - smoothstep(5.0, 15.0, -mvPosition.z);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uGlowIntensity;
        varying float vAlpha;
        
        void main() {
          // Create circular particle with soft edge
          vec2 center = gl_PointCoord - 0.5;
          float dist = length(center);
          
          if (dist > 0.5) discard;
          
          // Soft glow effect
          float glow = 1.0 - smoothstep(0.0, 0.5, dist);
          glow = pow(glow, 1.5);
          
          vec3 finalColor = uColor * (1.0 + uGlowIntensity);
          float finalAlpha = glow * vAlpha * (0.5 + uGlowIntensity * 0.5);
          
          gl_FragColor = vec4(finalColor, finalAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, []);
  
  // Animation loop
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    const positions = meshRef.current.geometry.attributes.position.array as Float32Array;
    const time = state.clock.elapsedTime;
    
    // Update shader time
    if (material.uniforms) {
      material.uniforms.uTime.value = time;
      material.uniforms.uGlowIntensity.value = glowIntensity;
    }
    
    // Rotate the entire system
    if (isPlaying) {
      meshRef.current.rotation.y += delta * 0.1 * simSpeed;
    }
    
    // Smoothly interpolate positions to target formation
    const lerpSpeed = delta * 2;
    for (let i = 0; i < particleCount; i++) {
      const idx = i * 3;
      
      // Add subtle noise movement
      const noiseX = Math.sin(time * 0.5 + i * 0.1) * 0.02 * simSpeed;
      const noiseY = Math.cos(time * 0.3 + i * 0.15) * 0.02 * simSpeed;
      const noiseZ = Math.sin(time * 0.4 + i * 0.2) * 0.02 * simSpeed;
      
      // Mouse interaction - particles avoid cursor
      const dx = positions[idx] - mouse.x * viewport.width * 0.5;
      const dy = positions[idx + 1] - mouse.y * viewport.height * 0.5;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const mouseForce = dist < 2 ? (2 - dist) * 0.1 : 0;
      
      // Lerp towards target with noise
      positions[idx] += (targetPositions[idx] + noiseX - positions[idx]) * lerpSpeed + dx * mouseForce * 0.01;
      positions[idx + 1] += (targetPositions[idx + 1] + noiseY - positions[idx + 1]) * lerpSpeed + dy * mouseForce * 0.01;
      positions[idx + 2] += (targetPositions[idx + 2] + noiseZ - positions[idx + 2]) * lerpSpeed;
    }
    
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });
  
  return (
    <points ref={meshRef} geometry={geometry} material={material} />
  );
}
  