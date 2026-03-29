import { useState } from 'react';
import { HelpCircle, X, FileUp, Box, Image as ImageIcon, Film } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import type { FormationType } from '@/types';

interface ControlPanelProps {
  particleCount: number;
  simSpeed: number;
  glowIntensity: number;
  fontSize: number;
  edgeThreshold: number;
  scale: number;
  fillGeometry: boolean;
  textInput: string;
  onParticleCountChange: (value: number) => void;
  onSimSpeedChange: (value: number) => void;
  onGlowIntensityChange: (value: number) => void;
  onFontSizeChange: (value: number) => void;
  onEdgeThresholdChange: (value: number) => void;
  onScaleChange: (value: number) => void;
  onFillGeometryChange: (value: boolean) => void;
  onTextInputChange: (value: string) => void;
  onFormationChange: (formation: FormationType) => void;
  onVisualizeText: () => void;
  showPanel: boolean;
}

export function ControlPanel({
  particleCount,
  simSpeed,
  glowIntensity,
  fontSize,
  edgeThreshold,
  scale,
  fillGeometry,
  textInput,
  onParticleCountChange,
  onSimSpeedChange,
  onGlowIntensityChange,
  onFontSizeChange,
  onEdgeThresholdChange,
  onScaleChange,
  onFillGeometryChange,
  onTextInputChange,
  onFormationChange,
  onVisualizeText,
  showPanel,
}: ControlPanelProps) {
  const [visualStyle, setVisualStyle] = useState('Neon');

  if (!showPanel) return null;

  return (
    <div className="fixed top-0 right-0 w-80 h-full z-40 glass-panel animate-slide-in-right overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-5 border-b border-[#00ff41]/20">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-lg font-bold text-white">AI Particle Simulator</h1>
          <button className="p-1.5 rounded-lg text-[#00ff41] hover:bg-[#00ff41]/10 transition-all">
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-white/50">Version 1.2</p>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-5 space-y-6">
        {/* System Core */}
        <section>
          <h2 className="section-header mb-4">System Core</h2>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs text-white/70">Particle Count</label>
                <span className="mono-value text-xs text-[#00ff41]">{particleCount.toLocaleString()} UNITS</span>
              </div>
              <Slider
                value={[particleCount]}
                onValueChange={([v]) => onParticleCountChange(v)}
                min={1000}
                max={50000}
                step={1000}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs text-white/70">Sim Speed</label>
                <span className="mono-value text-xs text-[#00ff41]">{simSpeed}%</span>
              </div>
              <Slider
                value={[simSpeed]}
                onValueChange={([v]) => onSimSpeedChange(v)}
                min={0}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs text-white/70">Glow Intensity</label>
                <span className="mono-value text-xs text-[#00ff41]">{glowIntensity}%</span>
              </div>
              <Slider
                value={[glowIntensity]}
                onValueChange={([v]) => onGlowIntensityChange(v)}
                min={0}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-xs text-white/70 mb-2 block">Visual Style</label>
              <select
                value={visualStyle}
                onChange={(e) => setVisualStyle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-black/50 border border-[#00ff41]/30 text-white text-sm focus:outline-none focus:border-[#00ff41]"
              >
                <option value="Neon">Neon</option>
                <option value="Matrix">Matrix</option>
                <option value="Cyberpunk">Cyberpunk</option>
                <option value="Minimal">Minimal</option>
              </select>
            </div>
          </div>
        </section>

        {/* Smart Text Engine */}
        <section>
          <h2 className="section-header mb-4">Smart Text Engine</h2>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs text-white/70">Font Size</label>
                <span className="mono-value text-xs text-[#00ff41]">{fontSize}px</span>
              </div>
              <Slider
                value={[fontSize]}
                onValueChange={([v]) => onFontSizeChange(v)}
                min={12}
                max={72}
                step={1}
                className="w-full"
              />
            </div>

            <div>
              <input
                type="text"
                value={textInput}
                onChange={(e) => onTextInputChange(e.target.value)}
                placeholder="Enter text..."
                className="w-full px-3 py-2 rounded-lg bg-black/50 border border-[#00ff41]/30 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#00ff41]"
              />
            </div>

            <button
              onClick={onVisualizeText}
              className="w-full neon-button text-sm font-medium"
            >
              VISUALIZE TEXT
            </button>
          </div>
        </section>

        {/* Media & 3D Imports */}
        <section>
          <h2 className="section-header mb-4">Media & 3D Imports</h2>
          
          <div className="space-y-3">
            <div className="upload-area flex items-center gap-3">
              <ImageIcon className="w-5 h-5 text-[#00ff41]" />
              <div className="flex-1">
                <p className="text-sm text-white/70">Upload Image</p>
              </div>
              <X className="w-4 h-4 text-white/50" />
            </div>

            <div className="upload-area flex items-center gap-3">
              <Film className="w-5 h-5 text-[#00ff41]" />
              <div className="flex-1">
                <p className="text-sm text-white/70">Upload Video</p>
              </div>
              <X className="w-4 h-4 text-white/50" />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs text-white/70">Volume</label>
                <span className="mono-value text-xs text-[#00ff41]">50%</span>
              </div>
              <Slider
                defaultValue={[50]}
                min={0}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            <div className="upload-area flex items-center gap-3">
              <Box className="w-5 h-5 text-[#00ff41]" />
              <div className="flex-1">
                <p className="text-sm text-white/70">Upload 3D Model</p>
                <p className="text-xs text-white/40">(GLB, OBJ, PDB)</p>
              </div>
              <X className="w-4 h-4 text-white/50" />
            </div>
          </div>
        </section>

        {/* Blueprint & CAD */}
        <section>
          <h2 className="section-header mb-4">Blueprint & CAD</h2>
          
          <div className="space-y-4">
            <div className="upload-area flex items-center gap-3">
              <FileUp className="w-5 h-5 text-[#00ff41]" />
              <div className="flex-1">
                <p className="text-sm text-white/70">Upload Blueprint</p>
              </div>
              <X className="w-4 h-4 text-white/50" />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs text-white/70">Edge Threshold</label>
                <span className="mono-value text-xs text-[#00ff41]">{edgeThreshold}%</span>
              </div>
              <Slider
                value={[edgeThreshold]}
                onValueChange={([v]) => onEdgeThresholdChange(v)}
                min={0}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs text-white/70">Scale</label>
                <span className="mono-value text-xs text-[#00ff41]">{scale}%</span>
              </div>
              <Slider
                value={[scale]}
                onValueChange={([v]) => onScaleChange(v)}
                min={10}
                max={200}
                step={5}
                className="w-full"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="text-xs text-white/70">Fill Geometry</label>
              <button
                onClick={() => onFillGeometryChange(!fillGeometry)}
                className={`w-10 h-5 rounded-full transition-all relative ${
                  fillGeometry ? 'bg-[#00ff41]' : 'bg-white/20'
                }`}
              >
                <span
                  className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                    fillGeometry ? 'left-5' : 'left-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Local Formations */}
        <section>
          <h2 className="section-header mb-4">Local Formations</h2>
          
          <div className="grid grid-cols-2 gap-2">
            {(['sphere', 'cube', 'helix', 'donut'] as FormationType[]).map((formation) => (
              <button
                key={formation}
                onClick={() => onFormationChange(formation)}
                className="px-3 py-2 rounded-lg bg-black/50 border border-[#00ff41]/30 text-white text-sm capitalize hover:bg-[#00ff41]/10 hover:border-[#00ff41] transition-all"
              >
                {formation}
              </button>
            ))}
          </div>
          
          <button className="w-full mt-2 px-3 py-2 rounded-lg bg-[#00ff41]/10 border border-[#00ff41]/50 text-[#00ff41] text-sm hover:bg-[#00ff41]/20 transition-all">
            Custom Editor
          </button>
        </section>

        {/* Share Section */}
        <section>
          <h2 className="section-header mb-4">Is This Worth Sharing?</h2>
          
          <div className="flex gap-2">
            <button className="flex-1 px-3 py-2 rounded-lg bg-black/50 border border-[#00ff41]/30 text-white text-sm hover:bg-[#00ff41]/10 transition-all">
              + Save Local
            </button>
            <button className="flex-1 px-3 py-2 rounded-lg bg-[#00ff41]/20 border border-[#00ff41] text-[#00ff41] text-sm hover:bg-[#00ff41]/30 transition-all">
              Publish
            </button>
          </div>
        </section>

        {/* Footer */}
        <div className="pt-4 border-t border-[#00ff41]/20 text-center">
          <p className="text-xs text-white/50">
            MADE WITH <span className="text-red-500">❤</span> BY{' '}
            <span className="text-[#00ff41]">CASBERRY</span>
          </p>
        </div>
      </div>
    </div>
  );
}
