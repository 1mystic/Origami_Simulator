import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, Plus, Trash2, Save, Download, FolderOpen, Square, Circle, Triangle, Pen, Minus, Mountain, ArrowDownToLine, RotateCcw, Play, Info } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import { useModel } from '../contexts/ModelContext';

export default function ModelEditor() {
  const navigate = useNavigate();
  const { saveCustomModel } = useModel();
  const canvasRef = useRef(null);
  const [paperSize, setPaperSize] = useState({ width: 400, height: 400 });
  const [paperShape, setPaperShape] = useState('square');
  const [foldLines, setFoldLines] = useState([]);
  const [foldSteps, setFoldSteps] = useState([]);
  const [drawMode, setDrawMode] = useState('valley'); // 'valley', 'mountain', or null
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentLine, setCurrentLine] = useState(null);
  const [modelName, setModelName] = useState('Untitled Model');
  const [selectedFoldLine, setSelectedFoldLine] = useState(null);

  // Available paper shapes with their draw functions
  const shapes = {
    square: { name: 'Square', icon: Square },
    rectangle: { name: 'Rectangle', icon: Square },
    circle: { name: 'Circle', icon: Circle },
    triangle: { name: 'Triangle', icon: Triangle },
  };

  // Draw the canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    // Set canvas size
    canvas.width = paperSize.width * dpr;
    canvas.height = paperSize.height * dpr;
    canvas.style.width = `${paperSize.width}px`;
    canvas.style.height = `${paperSize.height}px`;
    ctx.scale(dpr, dpr);

    // Clear canvas
    ctx.clearRect(0, 0, paperSize.width, paperSize.height);

    // Draw paper shape
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;

    ctx.beginPath();
    switch (paperShape) {
      case 'square':
      case 'rectangle':
        ctx.rect(0, 0, paperSize.width, paperSize.height);
        break;
      case 'circle':
        ctx.arc(paperSize.width / 2, paperSize.height / 2, Math.min(paperSize.width, paperSize.height) / 2, 0, Math.PI * 2);
        break;
      case 'triangle':
        ctx.moveTo(paperSize.width / 2, 0);
        ctx.lineTo(paperSize.width, paperSize.height);
        ctx.lineTo(0, paperSize.height);
        ctx.closePath();
        break;
    }
    ctx.fill();
    ctx.stroke();

    // Draw grid
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 0.5;
    const gridSize = 20;

    for (let x = gridSize; x < paperSize.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, paperSize.height);
      ctx.stroke();
    }

    for (let y = gridSize; y < paperSize.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(paperSize.width, y);
      ctx.stroke();
    }

    // Draw fold lines
    foldLines.forEach((line, index) => {
      const isSelected = selectedFoldLine === index;
      
      if (line.type === 'valley') {
        ctx.strokeStyle = isSelected ? '#3B82F6' : '#06B6D4';
        ctx.lineWidth = isSelected ? 3 : 2;
        ctx.setLineDash([5, 5]);
      } else if (line.type === 'mountain') {
        ctx.strokeStyle = isSelected ? '#EF4444' : '#F59E0B';
        ctx.lineWidth = isSelected ? 3 : 2;
        ctx.setLineDash([10, 5, 2, 5]);
      }

      ctx.beginPath();
      ctx.moveTo(line.start.x, line.start.y);
      ctx.lineTo(line.end.x, line.end.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw endpoints
      ctx.fillStyle = isSelected ? '#3B82F6' : '#64748b';
      ctx.beginPath();
      ctx.arc(line.start.x, line.start.y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(line.end.x, line.end.y, 4, 0, Math.PI * 2);
      ctx.fill();

      // Draw fold line number
      const midX = (line.start.x + line.end.x) / 2;
      const midY = (line.start.y + line.end.y) / 2;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = line.type === 'valley' ? '#06B6D4' : '#F59E0B';
      ctx.lineWidth = 3;
      ctx.font = 'bold 14px sans-serif';
      ctx.strokeText(index + 1, midX - 7, midY + 5);
      ctx.fillText(index + 1, midX - 7, midY + 5);
    });

    // Draw current line being drawn
    if (currentLine) {
      ctx.strokeStyle = drawMode === 'valley' ? '#06B6D4' : '#F59E0B';
      ctx.lineWidth = 2;
      ctx.setLineDash(drawMode === 'valley' ? [5, 5] : [10, 5, 2, 5]);
      ctx.beginPath();
      ctx.moveTo(currentLine.start.x, currentLine.start.y);
      ctx.lineTo(currentLine.end.x, currentLine.end.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }, [paperSize, paperShape, foldLines, currentLine, drawMode, selectedFoldLine]);

  const getCanvasCoordinates = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseDown = (e) => {
    if (!drawMode) return;

    const coords = getCanvasCoordinates(e);
    setIsDrawing(true);
    setCurrentLine({
      start: coords,
      end: coords,
      type: drawMode,
    });
  };

  const handleMouseMove = (e) => {
    if (!isDrawing || !currentLine) return;

    const coords = getCanvasCoordinates(e);
    setCurrentLine({
      ...currentLine,
      end: coords,
    });
  };

  const handleMouseUp = (e) => {
    if (!isDrawing || !currentLine) return;

    const coords = getCanvasCoordinates(e);
    const newLine = {
      ...currentLine,
      end: coords,
    };

    // Only add line if it has some length
    const length = Math.sqrt(
      Math.pow(newLine.end.x - newLine.start.x, 2) +
      Math.pow(newLine.end.y - newLine.start.y, 2)
    );

    if (length > 10) {
      setFoldLines([...foldLines, newLine]);
      setFoldSteps([...foldSteps, {
        foldLineIndex: foldLines.length,
        type: drawMode,
        description: `Fold ${drawMode} along line ${foldLines.length + 1}`,
      }]);
      toast.success(`Added ${drawMode} fold line ${foldLines.length + 1}`);
    }

    setIsDrawing(false);
    setCurrentLine(null);
  };

  const handleCanvasClick = (e) => {
    if (drawMode) return; // Don't select when drawing

    const coords = getCanvasCoordinates(e);
    const clickRadius = 10;

    // Check if clicked near any fold line
    for (let i = 0; i < foldLines.length; i++) {
      const line = foldLines[i];
      const distToLine = pointToLineDistance(coords, line.start, line.end);
      
      if (distToLine < clickRadius) {
        setSelectedFoldLine(i);
        return;
      }
    }

    setSelectedFoldLine(null);
  };

  const pointToLineDistance = (point, lineStart, lineEnd) => {
    const A = point.x - lineStart.x;
    const B = point.y - lineStart.y;
    const C = lineEnd.x - lineStart.x;
    const D = lineEnd.y - lineStart.y;

    const dot = A * C + B * D;
    const lenSq = C * C + D * D;
    let param = -1;

    if (lenSq !== 0) param = dot / lenSq;

    let xx, yy;

    if (param < 0) {
      xx = lineStart.x;
      yy = lineStart.y;
    } else if (param > 1) {
      xx = lineEnd.x;
      yy = lineEnd.y;
    } else {
      xx = lineStart.x + param * C;
      yy = lineStart.y + param * D;
    }

    const dx = point.x - xx;
    const dy = point.y - yy;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const deleteFoldLine = (index) => {
    const newFoldLines = foldLines.filter((_, i) => i !== index);
    const newFoldSteps = foldSteps.filter((step) => step.foldLineIndex !== index);
    setFoldLines(newFoldLines);
    setFoldSteps(newFoldSteps);
    setSelectedFoldLine(null);
    toast.success(`Deleted fold line ${index + 1}`);
  };

  const clearAll = () => {
    setFoldLines([]);
    setFoldSteps([]);
    setSelectedFoldLine(null);
    toast.success('Cleared all fold lines');
  };

  const saveModel = () => {
    const model = {
      name: modelName,
      paperSize,
      paperShape,
      foldLines,
      foldSteps,
      createdAt: new Date().toISOString(),
    };

    const json = JSON.stringify(model, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${modelName.replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Model saved successfully!');
  };

  const loadModel = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const model = JSON.parse(event.target.result);
        setModelName(model.name || 'Loaded Model');
        setPaperSize(model.paperSize || { width: 400, height: 400 });
        setPaperShape(model.paperShape || 'square');
        setFoldLines(model.foldLines || []);
        setFoldSteps(model.foldSteps || []);
        toast.success('Model loaded successfully!');
      } catch (error) {
        toast.error('Failed to load model file');
      }
    };
    reader.readAsText(file);
  };

  const testInSimulator = () => {
    if (foldSteps.length === 0) {
      toast.error('Please add at least one fold line before testing');
      return;
    }

    const model = {
      name: modelName,
      paperSize,
      paperShape,
      foldLines,
      foldSteps,
      createdAt: new Date().toISOString(),
      isCustomModel: true,
    };

    // Save to context and localStorage
    saveCustomModel(model);
    toast.success('Model saved! Redirecting to simulator...');
    
    // Navigate to simulator after a short delay
    setTimeout(() => {
      navigate('/simulator?model=custom');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Model Builder & Editor</h1>
            <p className="text-slate-400">Design custom origami models with fold lines and sequences</p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Model Name"
            />
            <Button onClick={saveModel} className="gap-2">
              <Save className="w-4 h-4" />
              Save
            </Button>
            <label>
              <input
                type="file"
                accept=".json"
                onChange={loadModel}
                className="hidden"
              />
              <Button variant="outline" className="gap-2 cursor-pointer">
                <FolderOpen className="w-4 h-4" />
                Load
              </Button>
            </label>
          </div>
        </div>

        {/* Quick Guide Alert */}
        {foldSteps.length === 0 && (
          <div className="bg-blue-950/30 border border-blue-800/50 rounded-lg p-4">
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-white font-semibold mb-2">How to Create Your Origami Model</h3>
                <ol className="text-sm text-slate-300 space-y-1 list-decimal list-inside">
                  <li>Configure paper shape and size in the left panel</li>
                  <li>Click "Valley Fold" or "Mountain Fold" to enable drawing mode</li>
                  <li>Click and drag on the canvas to draw fold lines</li>
                  <li>Each fold line creates a step in the sequence (right panel)</li>
                  <li>Click "Test in Simulator" to see your model in action!</li>
                </ol>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Panel - Paper Settings */}
          <div className="space-y-4">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white text-lg">Paper Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-slate-300 mb-2">Shape</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(shapes).map(([key, { name, icon: Icon }]) => (
                      <Button
                        key={key}
                        variant={paperShape === key ? 'default' : 'outline'}
                        onClick={() => setPaperShape(key)}
                        className="gap-2"
                      >
                        <Icon className="w-4 h-4" />
                        {name}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-slate-300 mb-2">Width (px)</Label>
                  <input
                    type="number"
                    value={paperSize.width}
                    onChange={(e) => setPaperSize({ ...paperSize, width: parseInt(e.target.value) || 400 })}
                    className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="200"
                    max="800"
                  />
                </div>

                <div>
                  <Label className="text-slate-300 mb-2">Height (px)</Label>
                  <input
                    type="number"
                    value={paperSize.height}
                    onChange={(e) => setPaperSize({ ...paperSize, height: parseInt(e.target.value) || 400 })}
                    className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="200"
                    max="800"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white text-lg">Draw Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  variant={drawMode === 'valley' ? 'default' : 'outline'}
                  onClick={() => setDrawMode(drawMode === 'valley' ? null : 'valley')}
                  className="w-full gap-2"
                >
                  <ArrowDownToLine className="w-4 h-4" />
                  Valley Fold
                  <Badge variant="secondary" className="ml-auto">- - -</Badge>
                </Button>

                <Button
                  variant={drawMode === 'mountain' ? 'default' : 'outline'}
                  onClick={() => setDrawMode(drawMode === 'mountain' ? null : 'mountain')}
                  className="w-full gap-2"
                >
                  <Mountain className="w-4 h-4" />
                  Mountain Fold
                  <Badge variant="secondary" className="ml-auto">-·-·-</Badge>
                </Button>

                <Button
                  variant="outline"
                  onClick={clearAll}
                  className="w-full gap-2 text-red-400 border-red-900 hover:bg-red-950"
                >
                  <RotateCcw className="w-4 h-4" />
                  Clear All
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white text-lg">Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between text-slate-300">
                  <span>Total Folds:</span>
                  <span className="font-semibold text-white">{foldLines.length}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Valley Folds:</span>
                  <span className="font-semibold text-cyan-400">
                    {foldLines.filter(l => l.type === 'valley').length}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Mountain Folds:</span>
                  <span className="font-semibold text-amber-400">
                    {foldLines.filter(l => l.type === 'mountain').length}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center - Canvas */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white text-lg">Canvas</CardTitle>
                  {drawMode && (
                    <Badge variant="default" className="animate-pulse">
                      Drawing {drawMode} fold - Click and drag
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center items-center bg-slate-950 rounded-lg p-8">
                  <canvas
                    ref={canvasRef}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onClick={handleCanvasClick}
                    className="border-2 border-slate-700 rounded-lg shadow-2xl cursor-crosshair"
                    style={{
                      cursor: drawMode ? 'crosshair' : 'pointer',
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Fold Sequence */}
          <div>
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white text-lg">Fold Sequence</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {foldSteps.length === 0 ? (
                    <div className="text-center text-slate-400 py-8">
                      <Pen className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>No folds yet</p>
                      <p className="text-sm">Start drawing fold lines</p>
                    </div>
                  ) : (
                    foldSteps.map((step, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border transition-all ${
                          selectedFoldLine === step.foldLineIndex
                            ? 'bg-blue-950/50 border-blue-700'
                            : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <Badge
                            variant={step.type === 'valley' ? 'default' : 'secondary'}
                            className={step.type === 'valley' ? 'bg-cyan-600' : 'bg-amber-600'}
                          >
                            Step {index + 1}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteFoldLine(step.foldLineIndex)}
                            className="h-6 w-6 p-0 text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                        <p className="text-sm text-slate-300">{step.description}</p>
                      </div>
                    ))
                  )}
                </div>

                {foldSteps.length > 0 && (
                  <Button onClick={testInSimulator} className="w-full mt-4 gap-2">
                    <Play className="w-4 h-4" />
                    Test in Simulator
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
