import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Upload, Sparkles, Check, Info, Clock, Layers } from 'lucide-react';
import { useModel } from '../contexts/ModelContext';
import { toast } from 'sonner';

const PRESET_MODELS = [
  {
    id: 'paper_airplane',
    name: 'Paper Airplane',
    difficulty: 'beginner',
    description: 'Classic paper airplane design',
    icon: '✈️',
    steps: 3,
    time: '2 min',
    tags: ['beginner', 'flying'],
  },
  {
    id: 'crane',
    name: 'Origami Crane',
    difficulty: 'intermediate',
    description: 'Traditional Japanese crane',
    icon: '🦢',
    steps: 4,
    time: '5 min',
    tags: ['traditional', 'elegant'],
  },
  {
    id: 'tessellation',
    name: 'Tessellation',
    difficulty: 'advanced',
    description: 'Complex repeating pattern',
    icon: '🔷',
    steps: 3,
    time: '8 min',
    tags: ['advanced', 'geometric'],
  },
];

const difficultyColors = {
  beginner: 'bg-green-500/20 border-green-500/30 text-green-400',
  intermediate: 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400',
  advanced: 'bg-red-500/20 border-red-500/30 text-red-400',
  expert: 'bg-purple-500/20 border-purple-500/30 text-purple-400',
  custom: 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400',
};

export default function ModelSelector({ selectedModel, onSelect }) {
  const { customModel } = useModel();
  const [hoveredModel, setHoveredModel] = useState(null);

  const handleSelect = (modelId) => {
    onSelect?.(modelId);
    const model = PRESET_MODELS.find(m => m.id === modelId);
    if (model) {
      toast.success(`Selected: ${model.name}`);
    }
  };

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wide">
          Select Model
        </h3>
        <Badge variant="outline" className="text-xs">
          {PRESET_MODELS.length + (customModel ? 1 : 0)} Available
        </Badge>
      </div>

      {/* Custom Model Card */}
      {customModel && (
        <Card
          className={`relative overflow-hidden cursor-pointer transition-all duration-200 ${
            selectedModel === 'custom'
              ? 'ring-2 ring-cyan-500 border-cyan-500/50 bg-cyan-500/5'
              : 'border-slate-700 hover:border-cyan-500/30 hover:bg-slate-800/50'
          }`}
          onClick={() => handleSelect('custom')}
          onMouseEnter={() => setHoveredModel('custom')}
          onMouseLeave={() => setHoveredModel(null)}
        >
          {/* Selection Indicator */}
          {selectedModel === 'custom' && (
            <div className="absolute top-2 right-2">
              <div className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            </div>
          )}

          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              {/* Icon */}
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-white mb-1 truncate">
                  {customModel.name}
                </h4>
                <p className="text-xs text-slate-400 mb-2 line-clamp-2">
                  Your custom origami design
                </p>

                {/* Stats */}
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <div className="flex items-center gap-1">
                    <Layers className="w-3 h-3" />
                    <span>{customModel.foldSteps?.length || 0} steps</span>
                  </div>
                  <Badge className={`text-xs ${difficultyColors.custom}`}>
                    custom
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Preset Models */}
      <div className="space-y-2">
        {PRESET_MODELS.map((model) => (
          <Card
            key={model.id}
            className={`relative overflow-hidden cursor-pointer transition-all duration-200 ${
              selectedModel === model.id
                ? 'ring-2 ring-blue-500 border-blue-500/50 bg-blue-500/5'
                : 'border-slate-700 hover:border-blue-500/30 hover:bg-slate-800/50'
            }`}
            onClick={() => handleSelect(model.id)}
            onMouseEnter={() => setHoveredModel(model.id)}
            onMouseLeave={() => setHoveredModel(null)}
          >
            {/* Selection Indicator */}
            {selectedModel === model.id && (
              <div className="absolute top-2 right-2 z-10">
                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center shadow-lg">
                  <Check className="w-4 h-4 text-white" />
                </div>
              </div>
            )}

            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-2xl flex-shrink-0 shadow-lg border border-slate-600">
                  {model.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-white mb-1">
                    {model.name}
                  </h4>
                  <p className="text-xs text-slate-400 mb-2 line-clamp-2">
                    {model.description}
                  </p>

                  {/* Stats Row */}
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
                    <div className="flex items-center gap-1">
                      <Layers className="w-3 h-3" />
                      <span>{model.steps} steps</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{model.time}</span>
                    </div>
                  </div>

                  {/* Tags & Difficulty */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge className={`text-xs ${difficultyColors[model.difficulty]}`}>
                      {model.difficulty}
                    </Badge>
                    {model.tags?.slice(0, 2).map(tag => (
                      <span key={tag} className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hover Info */}
              {hoveredModel === model.id && selectedModel !== model.id && (
                <div className="absolute bottom-2 right-2 text-xs text-blue-400 flex items-center gap-1 animate-fade-in">
                  <Info className="w-3 h-3" />
                  Click to select
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
