import React, { useState, useEffect } from 'react';
import Canvas3D from '../components/Canvas3D';
import PhysicsPanel from '../components/PhysicsPanel';
import ModelSelector from '../components/ModelSelector';
import FoldingControls from '../components/FoldingControls';
import { CollapsiblePanel } from '../components/CollapsiblePanel';
import ToolbarControls from '../components/ToolbarControls';
import { Card } from '../components/ui/card';
import { Activity, Info, Layers, Wind, Package, CheckCircle2 } from 'lucide-react';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

const getFoldSequence = (modelType) => {
  switch (modelType) {
    case 'paper_airplane':
      return {
        foldSequence: [
          {
            step: 0,
            instruction: 'Fold paper in half lengthwise',
            type: 'valley',
            targetAngle: 180,
          },
          {
            step: 1,
            instruction: 'Fold top corners to center line',
            type: 'valley',
            targetAngle: 135,
          },
          {
            step: 2,
            instruction: 'Fold wings down at 45° angle',
            type: 'mountain',
            targetAngle: 45,
          },
        ],
        manualFoldAngle: 0,
      };
    case 'crane':
      return {
        foldSequence: [
          { step: 0, instruction: 'Fold diagonally both directions', type: 'valley', targetAngle: 180 },
          { step: 1, instruction: 'Fold horizontally both directions', type: 'valley', targetAngle: 180 },
          { step: 2, instruction: 'Collapse into square base', type: 'valley', targetAngle: 90 },
        ],
        manualFoldAngle: 0,
      };
    case 'tessellation':
      return {
        foldSequence: [
          { step: 0, instruction: 'Create accordion fold pattern', type: 'valley', targetAngle: 90 },
          {
            step: 1,
            instruction: 'Alternate mountain and valley folds',
            type: 'mountain',
            targetAngle: 90,
          },
        ],
        manualFoldAngle: 0,
      };
    default:
      return {
        foldSequence: [{ step: 0, instruction: 'Fold in half', type: 'valley', targetAngle: 180 }],
        manualFoldAngle: 0,
      };
  }
};

export default function Simulator() {
  const [selectedModel, setSelectedModel] = useState('paper_airplane');
  const [isSimulating, setIsSimulating] = useState(false);
  const [currentFoldStep, setCurrentFoldStep] = useState(-1);
  const [isFolding, setIsFolding] = useState(false);
  const [foldState, setFoldState] = useState(getFoldSequence('paper_airplane'));

  const [physicsConfig, setPhysicsConfig] = useState({
    windStrength: 3.5,
    gravity: 9.81,
    airDensity: 1.2,
    paperStiffness: 0.5,
    windDirection: { x: 1, z: 0 },
  });

  // Panel visibility states
  const [panels, setPanels] = useState({
    folding: true,
    physics: false,
    model: false,
    info: false,
  });

  useEffect(() => {
    const newFoldState = getFoldSequence(selectedModel);
    setFoldState(newFoldState);
    setCurrentFoldStep(-1);
    setIsSimulating(false);
  }, [selectedModel]);

  const handleToggleSimulation = () => {
    if (currentFoldStep < foldState.foldSequence.length - 1) {
      toast.error('Please complete all folding steps first!');
      return;
    }
    setIsSimulating(!isSimulating);
    if (!isSimulating) {
      toast.success('Physics simulation started!');
    }
  };

  const handleReset = () => {
    setIsSimulating(false);
    setCurrentFoldStep(-1);
    setFoldState({
      ...foldState,
      manualFoldAngle: 0,
    });
    setPhysicsConfig({
      windStrength: 3.5,
      gravity: 9.81,
      airDensity: 1.2,
      paperStiffness: 0.5,
      windDirection: { x: 1, z: 0 },
    });
    toast.success('Simulation reset');
  };

  const handleModelSelect = (modelId) => {
    setSelectedModel(modelId);
    setPanels({ ...panels, model: false });
    toast.success(`Loaded ${modelId.replace('_', ' ')}`);
  };

  const handleStepFold = (direction) => {
    const totalSteps = foldState.foldSequence.length;

    if (direction === 'next' && currentFoldStep < totalSteps - 1) {
      const nextStep = currentFoldStep + 1;
      setCurrentFoldStep(nextStep);
      const targetAngle = foldState.foldSequence[nextStep].targetAngle;
      setFoldState({ ...foldState, manualFoldAngle: targetAngle });
    } else if (direction === 'prev' && currentFoldStep >= 0) {
      const prevStep = currentFoldStep - 1;
      setCurrentFoldStep(prevStep);
      if (prevStep >= 0) {
        const targetAngle = foldState.foldSequence[prevStep].targetAngle;
        setFoldState({ ...foldState, manualFoldAngle: targetAngle });
      } else {
        setFoldState({ ...foldState, manualFoldAngle: 0 });
      }
    } else if (direction === 'end') {
      const lastStep = totalSteps - 1;
      setCurrentFoldStep(lastStep);
      setFoldState({
        ...foldState,
        manualFoldAngle: foldState.foldSequence[lastStep].targetAngle,
      });
    }
  };

  const handleStartFolding = async () => {
    setIsFolding(true);
    const totalSteps = foldState.foldSequence.length;

    for (let i = 0; i <= totalSteps - 1; i++) {
      setCurrentFoldStep(i);
      const targetAngle = foldState.foldSequence[i].targetAngle;
      const currentAngle = foldState.manualFoldAngle || 0;
      const steps = 20;
      const increment = (targetAngle - currentAngle) / steps;

      for (let j = 0; j < steps; j++) {
        await new Promise((resolve) => setTimeout(resolve, 50));
        setFoldState((prev) => ({
          ...prev,
          manualFoldAngle: currentAngle + increment * (j + 1),
        }));
      }

      await new Promise((resolve) => setTimeout(resolve, 300));
    }

    setIsFolding(false);
    toast.success('Model fully folded!');
  };

  const handleResetFold = () => {
    setCurrentFoldStep(-1);
    setFoldState({ ...foldState, manualFoldAngle: 0 });
    setIsSimulating(false);
  };

  const togglePanel = (panelName) => {
    setPanels((prev) => ({ ...prev, [panelName]: !prev[panelName] }));
  };

  const isFullyFolded =
    currentFoldStep >= foldState.foldSequence.length - 1 &&
    foldState.foldSequence.length > 0;

  return (
    <div className="h-screen w-full overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 flex flex-col">
      {/* Top Header - Compact */}
      <div className="flex-shrink-0 px-6 py-4 border-b border-white/10 bg-slate-900/50 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Physics Simulator</h1>
              <p className="text-xs text-slate-400">Real-time origami folding & aerodynamics</p>
            </div>
          </div>

          {isFullyFolded && (
            <Badge className="bg-green-500/20 border-green-500/30 text-green-400 px-4 py-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Ready for Simulation
            </Badge>
          )}
        </div>
      </div>

      {/* Main Canvas Area - Full Height */}
      <div className="flex-1 relative">
        <Canvas3D
          model={selectedModel}
          physicsConfig={physicsConfig}
          isSimulating={isSimulating}
          foldState={foldState}
          currentFoldStep={currentFoldStep}
        />

        {/* Floating Help Hint */}
        {!isFullyFolded && currentFoldStep < 0 && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10">
            <Alert className="glass-panel border-blue-500/30 bg-blue-500/10 backdrop-blur-xl shadow-xl max-w-md">
              <Info className="h-4 w-4 text-blue-400" />
              <AlertDescription className="text-slate-300 text-sm">
                <strong className="text-blue-400">Quick Start:</strong> Open the folding panel
                (purple icon) to start folding your model
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Collapsible Left Panel - Folding Controls */}
        <CollapsiblePanel
          title="Folding Controls"
          icon={Layers}
          isOpen={panels.folding}
          onToggle={() => togglePanel('folding')}
          side="left"
        >
          <FoldingControls
            foldState={foldState}
            onFoldChange={setFoldState}
            onStartFolding={handleStartFolding}
            onStepFold={handleStepFold}
            onResetFold={handleResetFold}
            isFolding={isFolding}
            currentStep={currentFoldStep}
          />
        </CollapsiblePanel>

        {/* Collapsible Right Panel - Physics Controls */}
        <CollapsiblePanel
          title="Physics Settings"
          icon={Wind}
          isOpen={panels.physics}
          onToggle={() => togglePanel('physics')}
          side="right"
        >
          <PhysicsPanel
            config={physicsConfig}
            onChange={setPhysicsConfig}
            isSimulating={isSimulating}
            onToggleSimulation={handleToggleSimulation}
            onReset={handleReset}
          />
        </CollapsiblePanel>

        {/* Collapsible Model Selection Panel */}
        <CollapsiblePanel
          title="Select Model"
          icon={Package}
          isOpen={panels.model}
          onToggle={() => togglePanel('model')}
          side="left"
          className="top-[50%] -translate-y-1/2"
        >
          <ModelSelector
            selectedModel={selectedModel}
            onSelect={handleModelSelect}
            onCreateNew={() => {}}
          />
        </CollapsiblePanel>

        {/* Collapsible Info Panel */}
        <CollapsiblePanel
          title="Live Statistics"
          icon={Info}
          isOpen={panels.info}
          onToggle={() => togglePanel('info')}
          side="right"
          className="top-[50%] -translate-y-1/2"
        >
          <Card className="glass-panel border-white/10 p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-400" />
              Simulation Data
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800/30 border border-white/5">
                <span className="text-slate-400">Model:</span>
                <span className="text-white font-medium capitalize">
                  {selectedModel.replace('_', ' ')}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800/30 border border-white/5">
                <span className="text-slate-400">Fold Status:</span>
                <span
                  className={`font-medium ${isFullyFolded ? 'text-green-400' : 'text-orange-400'}`}
                >
                  {isFullyFolded ? '✓ Complete' : '○ In Progress'}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800/30 border border-white/5">
                <span className="text-slate-400">Fold Steps:</span>
                <span className="text-purple-400 font-mono">
                  {currentFoldStep + 1} / {foldState.foldSequence.length}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800/30 border border-white/5">
                <span className="text-slate-400">Wind Speed:</span>
                <span className="text-cyan-400 font-mono">
                  {physicsConfig.windStrength.toFixed(1)} m/s
                </span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800/30 border border-white/5">
                <span className="text-slate-400">Air Density:</span>
                <span className="text-blue-400 font-mono">
                  {physicsConfig.airDensity.toFixed(2)} kg/m³
                </span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800/30 border border-white/5">
                <span className="text-slate-400">Gravity:</span>
                <span className="text-purple-400 font-mono">
                  {physicsConfig.gravity.toFixed(2)} m/s²
                </span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800/30 border border-white/5">
                <span className="text-slate-400">Physics Engine:</span>
                <span
                  className={`font-medium flex items-center gap-2 ${
                    isSimulating ? 'text-green-400' : 'text-slate-500'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isSimulating ? 'bg-green-400 animate-pulse' : 'bg-slate-500'
                    }`}
                  />
                  {isSimulating ? 'Active' : 'Standby'}
                </span>
              </div>
            </div>
          </Card>

          <Card className="glass-panel border-white/10 p-6 mt-4">
            <h3 className="text-lg font-semibold text-white mb-3">Controls Guide</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2 p-2 rounded bg-slate-800/30">
                <span className="text-purple-400 font-bold">↻</span>
                <span>
                  <strong>Rotate:</strong> Drag on canvas
                </span>
              </li>
              <li className="flex items-start gap-2 p-2 rounded bg-slate-800/30">
                <span className="text-cyan-400 font-bold">⚲</span>
                <span>
                  <strong>Zoom:</strong> Mouse wheel
                </span>
              </li>
              <li className="flex items-start gap-2 p-2 rounded bg-slate-800/30">
                <span className="text-pink-400 font-bold">▶</span>
                <span>
                  <strong>Simulate:</strong> Fold first, then play
                </span>
              </li>
            </ul>
          </Card>
        </CollapsiblePanel>

        {/* Bottom Toolbar - Floating */}
        <ToolbarControls
          isSimulating={isSimulating}
          onToggleSimulation={handleToggleSimulation}
          onReset={handleReset}
          onToggleFoldingPanel={() => togglePanel('folding')}
          onTogglePhysicsPanel={() => togglePanel('physics')}
          onToggleModelPanel={() => togglePanel('model')}
          onToggleInfoPanel={() => togglePanel('info')}
          activeModel={selectedModel}
          isFullyFolded={isFullyFolded}
        />
      </div>
    </div>
  );
}
