import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaneTakeoff, Bird, Grid3x3, Mountain, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const presetModels = [
  {
    id: 'paper_airplane',
    name: 'Paper Airplane',
    icon: PlaneTakeoff,
    description: 'Classic dart airplane',
    color: 'text-blue-400',
    steps: 3
  },
  {
    id: 'crane',
    name: 'Origami Crane',
    icon: Bird,
    description: 'Traditional Japanese crane',
    color: 'text-pink-400',
    steps: 3
  },
  {
    id: 'tessellation',
    name: 'Tessellation',
    icon: Grid3x3,
    description: 'Geometric pattern',
    color: 'text-purple-400',
    steps: 2
  },
  {
    id: 'mountain_fold',
    name: 'Mountain Fold',
    icon: Mountain,
    description: 'Basic fold pattern',
    color: 'text-orange-400',
    steps: 1
  },
];

export default function ModelSelector({ selectedModel, onSelect, onCreateNew }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold text-white">Presets</h4>
        <Button
          size="sm"
          onClick={onCreateNew}
          className="bg-blue-500/20 border border-blue-500/30 text-blue-400 hover:bg-blue-500/30 h-8 text-xs"
        >
          <Plus className="w-3 h-3 mr-1" />
          Custom
        </Button>
      </div>

      <div className="space-y-2">
        {presetModels.map((model) => {
          const Icon = model.icon;
          const isSelected = selectedModel === model.id;
          
          return (
            <button
              key={model.id}
              onClick={() => onSelect(model.id)}
              className={`w-full p-3 rounded-xl border transition-all text-left ${
                isSelected
                  ? 'bg-blue-500/20 border-blue-500/50 shadow-lg'
                  : 'glass-panel border-white/10 hover:border-white/20 hover:bg-white/5'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg ${
                  isSelected ? 'bg-blue-500/20' : 'bg-slate-800/50'
                } flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${model.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="font-semibold text-white text-sm">{model.name}</h4>
                    <Badge variant="outline" className="border-white/20 text-slate-400 text-xs">
                      {model.steps} steps
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400">{model.description}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <Card className="glass-panel border-white/10 p-3 bg-blue-500/5">
        <p className="text-xs text-slate-300 leading-relaxed">
          <span className="text-blue-400 font-semibold">💡 Tip:</span> Select a model to load its folding instructions
        </p>
      </Card>
    </div>
  );
}