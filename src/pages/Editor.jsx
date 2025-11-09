import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Pencil, Save, RotateCcw, Download } from 'lucide-react';

export default function Editor() {
  const [isDrawing, setIsDrawing] = useState(false);
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= canvas.width; i += 20) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i <= canvas.height; i += 20) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }
  }, []);

  const handleMouseDown = () => setIsDrawing(true);
  const handleMouseUp = () => setIsDrawing(false);

  const handleMouseMove = (e) => {
    if (!isDrawing || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 px-6 py-6 border-b border-white/10 bg-slate-900/50 backdrop-blur-xl flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Crease Pattern Editor</h1>
          <p className="text-slate-400">Design custom origami fold patterns</p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          <Button variant="outline" className="border-white/10 text-slate-300 hover:bg-white/10">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex gap-6 p-6 overflow-hidden">
        {/* Canvas */}
        <div className="flex-1 flex flex-col">
          <Card className="glass-panel border-white/10 flex-1 p-4 overflow-hidden">
            <canvas
              ref={canvasRef}
              width={800}
              height={600}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseUp}
              className="w-full h-full border border-white/10 rounded-lg cursor-crosshair"
            />
          </Card>
        </div>

        {/* Sidebar */}
        <div className="w-80 space-y-4 overflow-y-auto">
          {/* Tools */}
          <Card className="glass-panel border-white/10 p-4">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Pencil className="w-4 h-4 text-purple-400" />
              Drawing Tools
            </h3>
            <div className="space-y-2">
              <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white">
                🖊️ Valley Fold
              </Button>
              <Button className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white">
                🏔️ Mountain Fold
              </Button>
              <Button className="w-full border border-white/10 text-slate-300 hover:bg-white/10">
                Clear Canvas
              </Button>
            </div>
          </Card>

          {/* Properties */}
          <Card className="glass-panel border-white/10 p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Properties</h3>
            <div className="space-y-4">
              <div>
                <Label className="text-xs text-slate-400 mb-2 block">Line Width</Label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  defaultValue="2"
                  className="w-full accent-blue-500"
                />
              </div>
              <div>
                <Label className="text-xs text-slate-400 mb-2 block">Model Name</Label>
                <input
                  type="text"
                  placeholder="My Origami"
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </Card>

          {/* Preview */}
          <Card className="glass-panel border-white/10 p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Preview</h3>
            <div className="aspect-square bg-slate-800 rounded-lg border border-white/10" />
          </Card>
        </div>
      </div>
    </div>
  );
}
