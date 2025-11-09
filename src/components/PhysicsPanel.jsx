import React from 'react';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Button } from './ui/button';
import { Wind, Droplets, Gauge, Thermometer } from 'lucide-react';

export default function PhysicsPanel({ physicsConfig, onConfigChange }) {
  const handleConfigChange = (key, value) => {
    onConfigChange(key, value);
  };

  return (
    <div className="space-y-4">
      {/* Wind Controls */}
      <div className="space-y-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-slate-300 text-xs flex items-center gap-2">
              <Wind className="w-3 h-3 text-cyan-400" />
              Wind Strength
            </Label>
            <span className="text-xs font-mono text-cyan-400">
              {physicsConfig.windStrength.toFixed(1)} m/s
            </span>
          </div>
          <Slider
            value={[physicsConfig.windStrength]}
            onValueChange={([value]) => handleConfigChange('windStrength', value)}
            min={0}
            max={15}
            step={0.1}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-slate-300 text-xs">Wind Direction</Label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { label: '←', dir: { x: -1, z: 0 } },
              { label: '↑', dir: { x: 0, z: -1 } },
              { label: '→', dir: { x: 1, z: 0 } },
              { label: '↙', dir: { x: -0.7, z: 0.7 } },
              { label: '↓', dir: { x: 0, z: 1 } },
              { label: '↘', dir: { x: 0.7, z: 0.7 } },
            ].map((btn) => (
              <Button
                key={btn.label}
                size="sm"
                variant="outline"
                onClick={() => handleConfigChange('windDirection', btn.dir)}
                className={`h-9 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white text-xs transition ${
                  physicsConfig.windDirection?.x === btn.dir.x && physicsConfig.windDirection?.z === btn.dir.z
                    ? 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400'
                    : ''
                }`}
              >
                {btn.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Environment Controls */}
      <div className="space-y-3 pt-3 border-t border-slate-700/30">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-slate-300 text-xs flex items-center gap-2">
              <Gauge className="w-3 h-3 text-purple-400" />
              Gravity
            </Label>
            <span className="text-xs font-mono text-purple-400">
              {physicsConfig.gravity.toFixed(1)} m/s²
            </span>
          </div>
          <Slider
            value={[physicsConfig.gravity]}
            onValueChange={([value]) => handleConfigChange('gravity', value)}
            min={0}
            max={25}
            step={0.5}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-slate-300 text-xs flex items-center gap-2">
              <Droplets className="w-3 h-3 text-blue-400" />
              Air Density
            </Label>
            <span className="text-xs font-mono text-blue-400">
              {physicsConfig.airDensity.toFixed(2)} kg/m³
            </span>
          </div>
          <Slider
            value={[physicsConfig.airDensity]}
            onValueChange={([value]) => handleConfigChange('airDensity', value)}
            min={0.5}
            max={2.5}
            step={0.1}
            className="w-full"
          />
        </div>
      </div>

      {/* Material Properties */}
      <div className="space-y-3 pt-3 border-t border-slate-700/30">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-slate-300 text-xs flex items-center gap-2">
              <Thermometer className="w-3 h-3 text-orange-400" />
              Paper Stiffness
            </Label>
            <span className="text-xs font-mono text-orange-400">
              {physicsConfig.paperStiffness.toFixed(2)}
            </span>
          </div>
          <Slider
            value={[physicsConfig.paperStiffness]}
            onValueChange={([value]) => handleConfigChange('paperStiffness', value)}
            min={0.1}
            max={1}
            step={0.05}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
