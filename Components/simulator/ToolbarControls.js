import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Layers, 
  Wind, 
  Settings,
  Grid3x3,
  Maximize2,
  Info,
  Package
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export default function ToolbarControls({
  isSimulating,
  onToggleSimulation,
  onReset,
  onToggleFoldingPanel,
  onTogglePhysicsPanel,
  onToggleModelPanel,
  onToggleInfoPanel,
  activeModel,
  isFullyFolded
}) {
  return (
    <TooltipProvider>
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div className="glass-panel border-white/10 rounded-2xl p-3 shadow-2xl flex items-center gap-2">
          {/* Model Selection */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                onClick={onToggleModelPanel}
                className="text-slate-300 hover:text-white hover:bg-white/10"
              >
                <Package className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Select Model</p>
            </TooltipContent>
          </Tooltip>

          <Separator orientation="vertical" className="h-8 bg-white/10" />

          {/* Folding Controls */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                onClick={onToggleFoldingPanel}
                className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
              >
                <Layers className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Folding Controls</p>
            </TooltipContent>
          </Tooltip>

          {/* Physics Controls */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                onClick={onTogglePhysicsPanel}
                className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
              >
                <Wind className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Physics Settings</p>
            </TooltipContent>
          </Tooltip>

          <Separator orientation="vertical" className="h-8 bg-white/10" />

          {/* Simulation Controls */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                onClick={onToggleSimulation}
                disabled={!isFullyFolded}
                className={`${
                  isSimulating
                    ? 'bg-red-500/20 hover:bg-red-500/30 text-red-400'
                    : 'bg-green-500/20 hover:bg-green-500/30 text-green-400'
                } disabled:opacity-30`}
              >
                {isSimulating ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{isSimulating ? 'Pause Simulation' : 'Start Simulation'}</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                onClick={onReset}
                className="text-orange-400 hover:text-orange-300 hover:bg-orange-500/10"
              >
                <RotateCcw className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Reset Simulation</p>
            </TooltipContent>
          </Tooltip>

          <Separator orientation="vertical" className="h-8 bg-white/10" />

          {/* Info */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                onClick={onToggleInfoPanel}
                className="text-slate-400 hover:text-white hover:bg-white/10"
              >
                <Info className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Info & Stats</p>
            </TooltipContent>
          </Tooltip>

          {/* Current Model Badge */}
          <div className="ml-2 px-4 py-2 bg-slate-800/50 rounded-lg border border-white/10">
            <div className="text-xs text-slate-400">Model</div>
            <div className="text-sm font-medium text-white capitalize">
              {activeModel.replace('_', ' ')}
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}