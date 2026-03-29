import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  RotateCcw, 
  Camera, 
  Maximize, 
  Settings, 
  Download,
  PanelLeft
} from 'lucide-react';

interface ToolbarProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  onScreenshot: () => void;
  onFullscreen: () => void;
  onTogglePanel: () => void;
  showPanel: boolean;
}

export function Toolbar({
  isPlaying,
  onPlayPause,
  onReset,
  onScreenshot,
  onFullscreen,
  onTogglePanel,
  showPanel,
}: ToolbarProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/80 to-transparent">
      {/* Left - Logo */}
      <div className="flex items-center gap-2">
        <button
          onClick={onTogglePanel}
          className={`p-2 rounded-lg transition-all duration-200 ${
            showPanel 
              ? 'bg-[#00ff41]/20 text-[#00ff41]' 
              : 'text-white/70 hover:text-[#00ff41] hover:bg-[#00ff41]/10'
          }`}
        >
          <PanelLeft className="w-5 h-5" />
        </button>
      </div>
      
      {/* Center - Playback Controls */}
      <div className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel">
        <button
          onClick={onReset}
          className="p-2 rounded-lg text-white/70 hover:text-[#00ff41] hover:bg-[#00ff41]/10 transition-all"
          title="Reset"
        >
          <SkipBack className="w-4 h-4" />
        </button>
        
        <button
          onClick={onPlayPause}
          className="p-3 rounded-full bg-[#00ff41]/20 text-[#00ff41] hover:bg-[#00ff41]/30 transition-all hover:scale-105"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        </button>
        
        <button
          onClick={onReset}
          className="p-2 rounded-lg text-white/70 hover:text-[#00ff41] hover:bg-[#00ff41]/10 transition-all"
          title="Next"
        >
          <SkipForward className="w-4 h-4" />
        </button>
      </div>
      
      {/* Right - Utility Buttons */}
      <div className="flex items-center gap-1">
        <button
          onClick={onReset}
          className="p-2 rounded-lg text-white/70 hover:text-[#00ff41] hover:bg-[#00ff41]/10 transition-all"
          title="Reset"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        
        <button
          onClick={onScreenshot}
          className="p-2 rounded-lg text-white/70 hover:text-[#00ff41] hover:bg-[#00ff41]/10 transition-all"
          title="Screenshot"
        >
          <Camera className="w-4 h-4" />
        </button>
        
        <button
          onClick={onFullscreen}
          className="p-2 rounded-lg text-white/70 hover:text-[#00ff41] hover:bg-[#00ff41]/10 transition-all"
          title="Fullscreen"
        >
          <Maximize className="w-4 h-4" />
        </button>
        
        <button
          className="p-2 rounded-lg text-white/70 hover:text-[#00ff41] hover:bg-[#00ff41]/10 transition-all"
          title="Settings"
        >
          <Settings className="w-4 h-4" />
        </button>
        
        <button
          className="p-2 rounded-lg text-white/70 hover:text-[#00ff41] hover:bg-[#00ff41]/10 transition-all"
          title="Download"
        >
          <Download className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
