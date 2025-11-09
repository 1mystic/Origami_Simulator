import React from 'react';
import { Button } from './ui/button';
import {
  Play,
  Pause,
  RotateCw,
  Wind,
  Layers,
  Package,
  Info,
  CheckCircle2,
} from 'lucide-react';
import { Badge } from './ui/badge';

export default function ToolbarControls({
  isSimulating,
  onToggleSimulation,
  onReset,
  onToggleFoldingPanel,
  onTogglePhysicsPanel,
  onToggleModelPanel,
  onToggleInfoPanel,
  activeModel,
  isFullyFolded,
}) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
      <div className="glass-panel border-white/10 rounded-full px-4 py-3 flex items-center gap-3 shadow-2xl">
        {/* Status Badge */}
        {isFullyFolded && (
          <Badge className="bg-green-500/20 border-green-500/30 text-green-400 text-xs flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Ready
          </Badge>
        )}

        {/* Main Controls */}
        <Button
          size="icon"
          className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
          onClick={onToggleSimulation}
          disabled={!isFullyFolded}
          title={isSimulating ? 'Pause simulation' : 'Play simulation'}
        >
          {isSimulating ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
        </Button>

        <Button
          size="icon"
          variant="outline"
          className="h-10 w-10 rounded-full border-white/10 text-slate-300 hover:bg-white/10"
          onClick={onReset}
          title="Reset simulation"
        >
          <RotateCw className="w-4 h-4" />
        </Button>

        {/* Separator */}
        <div className="w-px h-6 bg-white/10" />

        {/* Panel Toggles */}
        <Button
          size="icon"
          variant="ghost"
          className="h-10 w-10 rounded-full text-purple-400 hover:bg-purple-500/10"
          onClick={onToggleFoldingPanel}
          title="Folding controls"
        >
          <Layers className="w-4 h-4" />
        </Button>

        <Button
          size="icon"
          variant="ghost"
          className="h-10 w-10 rounded-full text-cyan-400 hover:bg-cyan-500/10"
          onClick={onTogglePhysicsPanel}
          title="Physics settings"
        >
          <Wind className="w-4 h-4" />
        </Button>

        <Button
          size="icon"
          variant="ghost"
          className="h-10 w-10 rounded-full text-orange-400 hover:bg-orange-500/10"
          onClick={onToggleModelPanel}
          title="Model selector"
        >
          <Package className="w-4 h-4" />
        </Button>

        <Button
          size="icon"
          variant="ghost"
          className="h-10 w-10 rounded-full text-blue-400 hover:bg-blue-500/10"
          onClick={onToggleInfoPanel}
          title="Statistics & help"
        >
          <Info className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
