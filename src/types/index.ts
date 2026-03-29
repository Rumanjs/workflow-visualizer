export type FormationType = 'sphere' | 'cube' | 'helix' | 'donut';

export interface ParticleSettings {
  particleCount: number;
  simSpeed: number;
  glowIntensity: number;
  visualStyle: string;
  fontSize: number;
  formation: FormationType;
  edgeThreshold: number;
  scale: number;
  fillGeometry: boolean;
}

export interface ParticleSystemState {
  settings: ParticleSettings;
  isPlaying: boolean;
  textInput: string;
}

export interface FormationInfo {
  name: string;
  description: string;
}

export const FORMATION_INFO: Record<FormationType, FormationInfo> = {
  sphere: {
    name: 'GEODESIC SPHERE',
    description: 'Perfect distribution of points. Radius is adjustable.',
  },
  cube: {
    name: 'CUBIC GRID',
    description: 'Particles arranged in a three-dimensional grid pattern.',
  },
  helix: {
    name: 'DOUBLE HELIX',
    description: 'Spiral formation with configurable radius and turns.',
  },
  donut: {
    name: 'TORUS RING',
    description: 'Donut-shaped particle distribution with smooth curves.',
  },
};
