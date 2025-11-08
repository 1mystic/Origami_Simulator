import React from 'react';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Wind, Droplets, Gauge, Thermometer } from 'lucide-react';

export default function PhysicsPanel({ 
  config, 
  onChange, 
  isSimulating
}) {
  return (
    <div className="space-y-4">
      {/* Wind Controls */}
      <Card className="glass-panel border-white/10 p-4">
        <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <Wind className="w-4 h-4 text-cyan-400" />
          Wind Settings
        </h4>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-slate-300 text-xs">Strength</Label>
              <span className="text-xs font-mono text-cyan-400">
                {config.windStrength.toFixed(1)} m/s
              </span>
            </div>
            <Slider
              value={[config.windStrength]}
              onValueChange={([value]) => onChange({ ...config, windStrength: value })}
              min={0}
              max={10}
              step={0.1}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-slate-300 text-xs">Direction</Label>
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
                  onClick={() => onChange({ ...config, windDirection: btn.dir })}
                  className={`h-9 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white ${
                    config.windDirection?.x === btn.dir.x && config.windDirection?.z === btn.dir.z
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
      </Card>

      {/* Environment Controls */}
      <Card className="glass-panel border-white/10 p-4">
        <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <Gauge className="w-4 h-4 text-purple-400" />
          Environment
        </h4>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-slate-300 text-xs flex items-center gap-1.5">
                <Gauge className="w-3 h-3 text-purple-400" />
                Gravity
              </Label>
              <span className="text-xs font-mono text-purple-400">
                {config.gravity.toFixed(1)} m/s²
              </span>
            </div>
            <Slider
              value={[config.gravity]}
              onValueChange={([value]) => onChange({ ...config, gravity: value })}
              min={0}
              max={20}
              step={0.5}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-slate-300 text-xs flex items-center gap-1.5">
                <Droplets className="w-3 h-3 text-blue-400" />
                Air Density
              </Label>
              <span className="text-xs font-mono text-blue-400">
                {config.airDensity.toFixed(2)} kg/m³
              </span>
            </div>
            <Slider
              value={[config.airDensity]}
              onValueChange={([value]) => onChange({ ...config, airDensity: value })}
              min={0.5}
              max={2}
              step={0.1}
              className="w-full"
            />
          </div>
        </div>
      </Card>

      {/* Material Properties */}
      <Card className="glass-panel border-white/10 p-4">
        <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-orange-400" />
          Material
        </h4>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-slate-300 text-xs">Paper Stiffness</Label>
            <span className="text-xs font-mono text-orange-400">
              {config.paperStiffness.toFixed(2)}
            </span>
          </div>
          <Slider
            value={[config.paperStiffness]}
            onValueChange={([value]) => onChange({ ...config, paperStiffness: value })}
            min={0.1}
            max={1}
            step={0.05}
            className="w-full"
          />
        </div>
      </Card>

      {/* Status */}
      <Card className="glass-panel border-white/10 p-4 bg-gradient-to-br from-blue-500/5 to-purple-500/5">
        <div className="space-y-2 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Engine Status:</span>
            <span className={`font-medium flex items-center gap-1.5 ${isSimulating ? 'text-green-400' : 'text-slate-500'}`}>
              <span className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-green-400 animate-pulse' : 'bg-slate-500'}`} />
              {isSimulating ? 'Running' : 'Standby'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">FPS Target:</span>
            <span className="text-cyan-400 font-mono">60</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Particles:</span>
            <span className="text-blue-400 font-mono">300</span>
          </div>
        </div>
      </Card>
    </div>
  );
}