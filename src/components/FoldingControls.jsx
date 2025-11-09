import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Label } from './ui/label';
import {
  Layers,
  ChevronRight,
  ChevronLeft,
  RotateCw,
  Maximize2,
  CheckCircle2,
  PlayCircle,
  StopCircle,
} from 'lucide-react';
import { Badge } from './ui/badge';

export default function FoldingControls({
  foldState,
  onFoldChange,
  onStartFolding,
  onStepFold,
  onResetFold,
  isFolding,
  currentStep,
}) {
  const totalSteps = foldState?.foldSequence?.length || 0;
  const progress = totalSteps > 0 ? ((currentStep + 1) / totalSteps) * 100 : 0;

  return (
    <div className="space-y-4">
      {/* Progress Section */}
      <Card className="glass-panel border-white/10 p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-white">Progress</h4>
          <Badge
            variant="outline"
            className={`text-xs ${
              currentStep >= totalSteps - 1 && totalSteps > 0
                ? 'bg-green-500/20 border-green-500/30 text-green-400'
                : 'bg-blue-500/20 border-blue-500/30 text-blue-400'
            }`}
          >
            {currentStep >= totalSteps - 1 && totalSteps > 0 ? (
              <>
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Complete
              </>
            ) : (
              `${currentStep + 1}/${totalSteps}`
            )}
          </Badge>
        </div>

        <div className="space-y-2">
          <div className="h-2 bg-slate-800/50 rounded-full overflow-hidden border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-xs text-slate-400 text-center">{progress.toFixed(0)}%</div>
        </div>
      </Card>

      {/* Current Step Info */}
      {totalSteps > 0 && currentStep < totalSteps && (
        <Card className="glass-panel border-white/10 p-4 bg-gradient-to-br from-purple-500/5 to-pink-500/5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-lg">
              <span className="text-base font-bold text-white">{currentStep + 1}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white mb-1.5 break-words">
                {foldState.foldSequence[currentStep]?.instruction || 'Fold crease'}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <Badge
                  variant="outline"
                  className={`${
                    foldState.foldSequence[currentStep]?.type === 'mountain'
                      ? 'border-red-500/30 text-red-400'
                      : 'border-blue-500/30 text-blue-400'
                  }`}
                >
                  {foldState.foldSequence[currentStep]?.type || 'valley'}
                </Badge>
                <Badge variant="outline" className="border-purple-500/30 text-purple-400">
                  {foldState.foldSequence[currentStep]?.targetAngle || 180}°
                </Badge>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Navigation Controls */}
      <Card className="glass-panel border-white/10 p-4">
        <h4 className="text-sm font-semibold text-white mb-3">Step Navigation</h4>
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              className="border-white/10 text-slate-300 hover:bg-white/5 disabled:opacity-30 text-xs"
              onClick={() => onStepFold('prev')}
              disabled={currentStep <= 0}
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-white/10 text-slate-300 hover:bg-white/5 disabled:opacity-30 text-xs"
              onClick={() => onStepFold('next')}
              disabled={currentStep >= totalSteps - 1}
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <Button
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-xs"
            onClick={onStartFolding}
            disabled={isFolding || totalSteps === 0}
            size="sm"
          >
            {isFolding ? (
              <>
                <StopCircle className="w-4 h-4 mr-2" />
                Folding...
              </>
            ) : (
              <>
                <PlayCircle className="w-4 h-4 mr-2" />
                Auto-Fold All
              </>
            )}
          </Button>

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onResetFold}
              className="border-white/10 text-slate-300 hover:bg-white/5 text-xs"
            >
              <RotateCw className="w-4 h-4 mr-1" />
              Unfold
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onStepFold('end')}
              className="border-white/10 text-slate-300 hover:bg-white/5 text-xs"
              disabled={currentStep >= totalSteps - 1}
            >
              <Maximize2 className="w-4 h-4 mr-1" />
              Complete
            </Button>
          </div>
        </div>
      </Card>

      {/* Manual Control */}
      <Card className="glass-panel border-white/10 p-4">
        <h4 className="text-sm font-semibold text-white mb-3">Manual Fold</h4>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Slider
              value={[foldState?.manualFoldAngle || 0]}
              onValueChange={([value]) =>
                onFoldChange({ ...foldState, manualFoldAngle: value })
              }
              min={0}
              max={180}
              step={5}
              className="flex-1"
            />
            <span className="text-sm font-mono text-purple-400 w-12 text-right">
              {foldState?.manualFoldAngle || 0}°
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Flat', angle: 0 },
              { label: '90°', angle: 90 },
              { label: 'Full', angle: 180 },
            ].map((preset) => (
              <Button
                key={preset.label}
                size="sm"
                variant="outline"
                onClick={() =>
                  onFoldChange({
                    ...foldState,
                    manualFoldAngle: preset.angle,
                  })
                }
                className="border-white/10 text-slate-300 hover:bg-white/10 hover:text-white text-xs"
              >
                {preset.label}
              </Button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
