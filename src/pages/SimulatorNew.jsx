import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, NavLink } from 'react-router-dom';
import { Menu, X, Play, Pause, RotateCcw, ChevronLeft, ChevronRight, Info, Layers, BookOpen, Pen } from 'lucide-react';
import Canvas3DEnhanced from '../components/Canvas3DEnhanced';
import PhysicsPanel from '../components/PhysicsPanel';
import FoldingControls from '../components/FoldingControls';
import { Alert, AlertDescription } from '../components/ui/alert';
import { toast } from 'sonner';
import { useModel } from '../contexts/ModelContext';

const getFoldSequence = (modelType, customModel = null) => {
  // If custom model is provided, use its fold steps
  if (modelType === 'custom' && customModel) {
    return customModel.foldSteps.map((step, index) => ({
      name: step.description || `Step ${index + 1}`,
      angle: 180, // Default angle, can be customized
      type: step.type,
    }));
  }

  switch (modelType) {
    case 'paper_airplane':
      return [
        { name: 'Center fold', angle: 180 },
        { name: 'Nose folds', angle: 135 },
        { name: 'Wing folds', angle: 45 },
      ];
    case 'crane':
      return [
        { name: 'Diagonal folds', angle: 90 },
        { name: 'Horizontal folds', angle: 90 },
        { name: 'Collapse to square', angle: 180 },
        { name: 'Wing formation', angle: 120 },
      ];
    case 'tessellation':
      return [
        { name: 'Accordion folds', angle: 90 },
        { name: 'Mountain alternates', angle: 90 },
        { name: 'Pattern complete', angle: 180 },
      ];
    default:
      return [{ name: 'Fold in half', angle: 180 }];
  }
};

export default function SimulatorNew() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { customModel, loadCustomModel } = useModel();
  const [selectedModel, setSelectedModel] = useState('paper_airplane');
  const [isSimulating, setIsSimulating] = useState(false);
  const [currentFoldStep, setCurrentFoldStep] = useState(-1);
  const [isFolding, setIsFolding] = useState(false);
  const [showLeftSidebar, setShowLeftSidebar] = useState(true);
  const [showRightSidebar, setShowRightSidebar] = useState(true);
  const [hasLoadedFromUrl, setHasLoadedFromUrl] = useState(false);

  const [foldState, setFoldState] = useState({
    foldSequence: [],
    manualFoldAngle: 0,
  });

  const [physicsConfig, setPhysicsConfig] = useState({
    windStrength: 5.0,
    windDirection: { x: 1, z: 0.3 },
    gravity: 9.81,
    airDensity: 1.2,
    paperStiffness: 0.5,
  });

  const foldSequence = getFoldSequence(selectedModel, customModel);

  // Check URL params for custom model - ONLY ONCE
  useEffect(() => {
    if (hasLoadedFromUrl) return;
    
    const modelParam = searchParams.get('model');
    if (modelParam === 'custom') {
      const loaded = loadCustomModel();
      if (loaded) {
        setSelectedModel('custom');
        toast.success(`Loaded custom model: ${loaded.name}`);
        setHasLoadedFromUrl(true);
      } else {
        toast.error('No custom model found');
        setHasLoadedFromUrl(true);
      }
    }
  }, [searchParams, hasLoadedFromUrl, loadCustomModel]);

  useEffect(() => {
    const newFoldSequence = getFoldSequence(selectedModel, customModel);
    setFoldState({ foldSequence: [], manualFoldAngle: 0 });
    setCurrentFoldStep(-1);
    setIsSimulating(false);
  }, [selectedModel, customModel]);

  const handleToggleSimulation = () => {
    setIsSimulating(!isSimulating);
    if (!isSimulating) {
      toast.success('Physics simulation started!');
    } else {
      toast.success('Physics simulation paused');
    }
  };

  const handleReset = () => {
    setCurrentFoldStep(-1);
    setFoldState({ foldSequence: [], manualFoldAngle: 0 });
    setIsSimulating(false);
    toast.success('Simulation reset');
  };

  const handleStepFold = (direction) => {
    if (direction === 'next' && currentFoldStep < foldSequence.length - 1) {
      const nextStep = currentFoldStep + 1;
      setCurrentFoldStep(nextStep);
      setFoldState({
        ...foldState,
        manualFoldAngle: foldSequence[nextStep].angle,
      });
      toast.success(`Step ${nextStep + 1}: ${foldSequence[nextStep].name}`);
    } else if (direction === 'prev' && currentFoldStep > -1) {
      const prevStep = currentFoldStep - 1;
      setCurrentFoldStep(prevStep);
      if (prevStep >= 0) {
        setFoldState({
          ...foldState,
          manualFoldAngle: foldSequence[prevStep].angle,
        });
        toast.success(`Step ${prevStep + 1}: ${foldSequence[prevStep].name}`);
      } else {
        setFoldState({ foldSequence: [], manualFoldAngle: 0 });
        toast.success('Unfolded to start');
      }
    } else if (direction === 'end' && currentFoldStep < foldSequence.length - 1) {
      // Jump to the last step
      const lastStep = foldSequence.length - 1;
      setCurrentFoldStep(lastStep);
      setFoldState({
        ...foldState,
        manualFoldAngle: foldSequence[lastStep].angle,
      });
      toast.success('Jumped to final fold!');
    }
  };

  const handleAutoFold = async () => {
    setIsFolding(true);
    for (let i = 0; i < foldSequence.length; i++) {
      setCurrentFoldStep(i);
      setFoldState({
        foldSequence: foldSequence.slice(0, i + 1),
        manualFoldAngle: foldSequence[i].angle,
      });
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
    setIsFolding(false);
    toast.success('Folding complete!');
  };

  const handlePhysicsChange = (key, value) => {
    setPhysicsConfig((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const isFullyFolded = currentFoldStep === foldSequence.length - 1 && foldSequence.length > 0;

  return (
    <div className="w-full h-screen flex flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-slate-100 overflow-hidden">
      {/* ==================== FIXED TOP NAVIGATION BAR ==================== */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-lg">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left Section - Logo & Nav Links */}
            <div className="flex items-center gap-6">
              {/* Logo */}
              <NavLink to="/simulator" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-lg shadow-lg">
                  <Layers className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-white">Origami Simulator</h1>
                  <p className="text-xs text-slate-400">Physics-Based Folding</p>
                </div>
              </NavLink>

              {/* Navigation Links */}
              <div className="flex items-center gap-2">
                <NavLink
                  to="/simulator"
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium transition-all text-sm ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`
                  }
                >
                  <Play className="w-4 h-4" />
                  Simulator
                </NavLink>
                <NavLink
                  to="/library"
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium transition-all text-sm ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`
                  }
                >
                  <BookOpen className="w-4 h-4" />
                  Library
                </NavLink>
                <NavLink
                  to="/editor"
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium transition-all text-sm ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`
                  }
                >
                  <Pen className="w-4 h-4" />
                  Editor
                </NavLink>
              </div>
            </div>

            {/* Center Section - Model Info & Status */}
            <div className="flex items-center gap-3">
              <span className="px-3 py-1.5 rounded-lg text-sm bg-blue-500/20 text-blue-300 border border-blue-500/30 font-semibold">
                {selectedModel.replace('_', ' ').toUpperCase()}
              </span>
              {isFullyFolded && (
                <span className="px-3 py-1.5 rounded-lg text-sm bg-green-500/20 text-green-300 border border-green-500/30 font-semibold flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  Ready
                </span>
              )}
            </div>

            {/* Right Section - Sidebar Toggles */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowLeftSidebar(!showLeftSidebar)}
                className="p-2 hover:bg-blue-500/10 rounded-lg transition text-blue-400 hover:text-blue-300"
                title="Toggle controls panel"
              >
                {showLeftSidebar ? <ChevronLeft size={20} /> : <Menu size={20} />}
              </button>
              <button
                onClick={() => setShowRightSidebar(!showRightSidebar)}
                className="p-2 hover:bg-cyan-500/10 rounded-lg transition text-cyan-400 hover:text-cyan-300"
                title="Toggle physics panel"
              >
                {showRightSidebar ? <ChevronRight size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ==================== MAIN CONTENT ==================== */}
      <div className="flex-1 flex gap-0 overflow-hidden pt-16">
        {/* ==================== LEFT SIDEBAR ==================== */}
        <div
          className={`transition-all duration-300 overflow-hidden bg-slate-900/20 border-r border-blue-500/20 backdrop-blur-sm flex flex-col ${
            showLeftSidebar ? 'w-80' : 'w-0'
          }`}
        >
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Folding Controls */}
            <div className="bg-cyan-500/5 rounded-lg p-4 border border-cyan-500/20">
              <h3 className="font-semibold text-sm text-cyan-300 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                Fold Progress
              </h3>
              <FoldingControls
                foldState={{
                  foldSequence: foldSequence.map((step, idx) => ({
                    instruction: step.name,
                    type: step.type || 'valley',
                    targetAngle: step.angle,
                  })),
                  manualFoldAngle: foldState.manualFoldAngle,
                }}
                onFoldChange={setFoldState}
                onStartFolding={handleAutoFold}
                onStepFold={handleStepFold}
                onResetFold={handleReset}
                isFolding={isFolding}
                currentStep={currentFoldStep}
              />
            </div>

            {/* Quick Stats */}
            <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/30">
              <h3 className="font-semibold text-xs text-slate-400 mb-2 uppercase tracking-wide">Quick Stats</h3>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex justify-between py-1 border-b border-slate-700/50">
                  <span>Step:</span>
                  <span className="font-semibold text-cyan-400">
                    {currentFoldStep >= 0 ? currentFoldStep + 1 : 0} / {foldSequence.length}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-700/50">
                  <span>Status:</span>
                  <span className={`font-semibold ${isSimulating ? 'text-green-400' : 'text-slate-500'}`}>
                    {isSimulating ? '● Active' : '○ Idle'}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Wind Force:</span>
                  <span className="font-semibold text-blue-400">{physicsConfig.windStrength.toFixed(1)}</span>
                </div>
              </div>
            </div>

            {/* Help Section */}
            <Alert className="bg-blue-500/10 border-blue-500/20">
              <Info className="h-4 w-4 text-blue-400" />
              <AlertDescription className="text-xs text-slate-300">
                <strong className="text-blue-300">Tip:</strong> Fold the paper completely before enabling the physics simulation to see wind and gravity effects.
              </AlertDescription>
            </Alert>
          </div>
        </div>

        {/* ==================== MAIN CANVAS ==================== */}
        <div className="flex-1 flex flex-col gap-0 min-w-0">
          {/* Canvas Area */}
          <div className="flex-1 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 overflow-hidden">
            <Canvas3DEnhanced
              model={selectedModel}
              customModelData={selectedModel === 'custom' ? customModel : null}
              physicsConfig={physicsConfig}
              isSimulating={isSimulating}
              foldState={foldState}
              currentFoldStep={currentFoldStep}
            />
          </div>

          {/* Bottom Control Bar */}
          <div className="bg-slate-900/80 border-t border-blue-500/20 backdrop-blur-md px-6 py-4">
            {/* Top Row - Step Info */}
            {foldSequence.length > 0 && (
              <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-700/50">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 bg-slate-800/70 px-4 py-2 rounded-lg border border-slate-700/50">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Step</span>
                      <span className="text-2xl font-bold text-cyan-400">
                        {currentFoldStep >= 0 ? currentFoldStep + 1 : 0}
                      </span>
                      <span className="text-slate-500">/</span>
                      <span className="text-xl font-semibold text-slate-400">{foldSequence.length}</span>
                    </div>
                  </div>
                  
                  {currentFoldStep >= 0 && currentFoldStep < foldSequence.length && (
                    <div className="bg-blue-500/10 px-4 py-2 rounded-lg border border-blue-500/30">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium text-blue-300">
                          {foldSequence[currentFoldStep].name}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs bg-slate-800/50 px-3 py-2 rounded-lg border border-slate-700/30">
                  <span className="text-slate-500">Rendering:</span>
                  <span className="text-green-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                    60 FPS
                  </span>
                </div>
              </div>
            )}

            {/* Bottom Row - Control Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleToggleSimulation}
                  className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-lg ${
                    isSimulating
                      ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border border-red-400/50 shadow-red-500/30'
                      : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white border border-green-400/50 shadow-green-500/30'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                  disabled={!isFullyFolded && !isSimulating}
                >
                  {isSimulating ? (
                    <>
                      <Pause size={18} />
                      Pause Simulation
                    </>
                  ) : (
                    <>
                      <Play size={18} />
                      Start Simulation
                    </>
                  )}
                </button>

                <button
                  onClick={handleReset}
                  className="px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all bg-slate-700/70 hover:bg-slate-600/70 text-slate-200 border border-slate-600/50 shadow-lg"
                >
                  <RotateCcw size={18} />
                  Reset All
                </button>
              </div>

              {/* Status Badges */}
              <div className="flex items-center gap-3">
                {!isFullyFolded && foldSequence.length > 0 && (
                  <div className="px-4 py-2 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 text-sm font-medium flex items-center gap-2">
                    <Info size={16} />
                    Complete folding to simulate
                  </div>
                )}
                {isFullyFolded && (
                  <div className="px-4 py-2 rounded-lg bg-green-500/20 border border-green-500/30 text-green-300 text-sm font-semibold flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                    Ready to Simulate
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ==================== RIGHT SIDEBAR ==================== */}
        <div
          className={`transition-all duration-300 overflow-hidden bg-slate-900/20 border-l border-cyan-500/20 backdrop-blur-sm flex flex-col ${
            showRightSidebar ? 'w-80' : 'w-0'
          }`}
        >
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Physics Settings */}
            <div className="bg-cyan-500/5 rounded-lg p-4 border border-cyan-500/20">
              <h3 className="font-semibold text-sm text-cyan-300 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                Physics Parameters
              </h3>
              <PhysicsPanel physicsConfig={physicsConfig} onConfigChange={handlePhysicsChange} />
            </div>

            {/* Simulation Statistics */}
            <div className="bg-purple-500/5 rounded-lg p-4 border border-purple-500/20">
              <h3 className="font-semibold text-sm text-purple-300 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                Statistics
              </h3>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex justify-between py-1 border-b border-slate-700/30">
                  <span>Air Particles:</span>
                  <span className="font-semibold text-purple-400">400</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-700/30">
                  <span>Mesh Vertices:</span>
                  <span className="font-semibold text-purple-400">3,721</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-700/30">
                  <span>Subdivisions:</span>
                  <span className="font-semibold text-purple-400">60×60</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Triangles:</span>
                  <span className="font-semibold text-purple-400">7,200</span>
                </div>
              </div>
            </div>

            {/* Current Parameters Display */}
            <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/30">
              <h3 className="font-semibold text-xs text-slate-400 mb-2 uppercase tracking-wide">Active Parameters</h3>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>Model:</span>
                  <span className="font-mono text-blue-400">{selectedModel}</span>
                </div>
                <div className="flex justify-between">
                  <span>Wind Direction:</span>
                  <span className="font-mono text-cyan-400">
                    ({physicsConfig.windDirection.x.toFixed(1)}, {physicsConfig.windDirection.z.toFixed(1)})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Gravity:</span>
                  <span className="font-mono text-purple-400">{physicsConfig.gravity.toFixed(1)} m/s²</span>
                </div>
                <div className="flex justify-between">
                  <span>Air Density:</span>
                  <span className="font-mono text-pink-400">{physicsConfig.airDensity.toFixed(2)} kg/m³</span>
                </div>
              </div>
            </div>

            {/* Tips */}
            <Alert className="bg-slate-800/30 border-slate-700/30">
              <Info className="h-4 w-4 text-slate-400" />
              <AlertDescription className="text-xs text-slate-300">
                <strong className="text-slate-200">Tips:</strong> Increase wind strength to see dramatic paper deformation. Rotate the view with your mouse to see 3D effects.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </div>
  );
}
