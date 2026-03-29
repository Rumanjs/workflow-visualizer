import { useState, useCallback } from 'react';
import { ParticleScene } from '@/components/particles/ParticleScene';
import { Toolbar } from '@/components/ui/Toolbar';
import { ControlPanel } from '@/components/ui/ControlPanel';
import { FormationSelector } from '@/components/ui/FormationSelector';
import { InfoCard } from '@/components/ui/InfoCard';
import type { FormationType } from '@/types';
import './App.css';

function App() {
  // Core state
  const [isPlaying, setIsPlaying] = useState(true);
  const [showPanel, setShowPanel] = useState(true);
  const [formation, setFormation] = useState<FormationType>('sphere');
  
  // Particle settings
  const [particleCount, setParticleCount] = useState(20000);
  const [simSpeed, setSimSpeed] = useState(50);
  const [glowIntensity, setGlowIntensity] = useState(50);
  
  // Text engine settings
  const [fontSize, setFontSize] = useState(24);
  const [textInput, setTextInput] = useState('');
  
  // Blueprint settings
  const [edgeThreshold, setEdgeThreshold] = useState(50);
  const [scale, setScale] = useState(100);
  const [fillGeometry, setFillGeometry] = useState(false);

  // Handlers
  const handlePlayPause = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const handleReset = useCallback(() => {
    setParticleCount(20000);
    setSimSpeed(50);
    setGlowIntensity(50);
    setFormation('sphere');
    setIsPlaying(true);
  }, []);

  const handleScreenshot = useCallback(() => {
    // Screenshot functionality would be implemented here
    console.log('Screenshot captured');
  }, []);

  const handleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }, []);

  const handleVisualizeText = useCallback(() => {
    console.log('Visualizing text:', textInput);
  }, [textInput]);

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      {/* 3D Particle Scene */}
      <ParticleScene
        particleCount={particleCount}
        formation={formation}
        simSpeed={simSpeed / 50}
        glowIntensity={glowIntensity / 100}
        isPlaying={isPlaying}
      />

      {/* UI Overlay */}
      <Toolbar
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        onReset={handleReset}
        onScreenshot={handleScreenshot}
        onFullscreen={handleFullscreen}
        onTogglePanel={() => setShowPanel(!showPanel)}
        showPanel={showPanel}
      />

      <ControlPanel
        particleCount={particleCount}
        simSpeed={simSpeed}
        glowIntensity={glowIntensity}
        fontSize={fontSize}
        edgeThreshold={edgeThreshold}
        scale={scale}
        fillGeometry={fillGeometry}
        textInput={textInput}
        onParticleCountChange={setParticleCount}
        onSimSpeedChange={setSimSpeed}
        onGlowIntensityChange={setGlowIntensity}
        onFontSizeChange={setFontSize}
        onEdgeThresholdChange={setEdgeThreshold}
        onScaleChange={setScale}
        onFillGeometryChange={setFillGeometry}
        onTextInputChange={setTextInput}
        onFormationChange={setFormation}
        onVisualizeText={handleVisualizeText}
        showPanel={showPanel}
      />

      <FormationSelector
        formation={formation}
        onFormationChange={setFormation}
      />

      <InfoCard formation={formation} />
    </div>
  );
}

export default App;
