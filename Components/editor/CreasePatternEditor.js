import React, { useRef, useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Mountain, Minus, Grid3x3, Move, Plus, Trash2, MousePointer } from 'lucide-react';

export default function CreasePatternEditor({ pattern, onChange }) {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState('select'); // select, addVertex, addCrease
  const [selectedItems, setSelectedItems] = useState([]);
  const [creaseType, setCreaseType] = useState('valley');
  const [hoveredItem, setHoveredItem] = useState(null);

  const CANVAS_SIZE = 600;
  const GRID_SIZE = 20;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const scale = CANVAS_SIZE / 4; // Map -2 to 2 range to canvas

    const drawGrid = () => {
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      
      for (let i = 0; i <= GRID_SIZE; i++) {
        const pos = (i / GRID_SIZE) * CANVAS_SIZE;
        ctx.beginPath();
        ctx.moveTo(pos, 0);
        ctx.lineTo(pos, CANVAS_SIZE);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(0, pos);
        ctx.lineTo(CANVAS_SIZE, pos);
        ctx.stroke();
      }

      // Center lines
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(CANVAS_SIZE / 2, 0);
      ctx.lineTo(CANVAS_SIZE / 2, CANVAS_SIZE);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, CANVAS_SIZE / 2);
      ctx.lineTo(CANVAS_SIZE, CANVAS_SIZE / 2);
      ctx.stroke();
    };

    const toCanvas = (x, y) => {
      return {
        x: (x + 2) * (CANVAS_SIZE / 4),
        y: (2 - y) * (CANVAS_SIZE / 4)
      };
    };

    const drawCreases = () => {
      if (!pattern?.creases) return;

      pattern.creases.forEach((crease, idx) => {
        const start = pattern.vertices[crease.start];
        const end = pattern.vertices[crease.end];
        
        if (!start || !end) return;

        const startPos = toCanvas(start.x, start.y);
        const endPos = toCanvas(end.x, end.y);

        // Crease line
        ctx.beginPath();
        ctx.moveTo(startPos.x, startPos.y);
        ctx.lineTo(endPos.x, endPos.y);
        
        if (crease.type === 'mountain') {
          ctx.strokeStyle = hoveredItem?.type === 'crease' && hoveredItem.idx === idx ? '#ef4444' : '#dc2626';
          ctx.lineWidth = 3;
          ctx.setLineDash([10, 5]);
        } else if (crease.type === 'valley') {
          ctx.strokeStyle = hoveredItem?.type === 'crease' && hoveredItem.idx === idx ? '#3b82f6' : '#2563eb';
          ctx.lineWidth = 3;
          ctx.setLineDash([15, 5, 5, 5]);
        } else {
          ctx.strokeStyle = hoveredItem?.type === 'crease' && hoveredItem.idx === idx ? '#94a3b8' : '#64748b';
          ctx.lineWidth = 4;
          ctx.setLineDash([]);
        }
        
        ctx.stroke();
        ctx.setLineDash([]);
      });
    };

    const drawVertices = () => {
      if (!pattern?.vertices) return;

      pattern.vertices.forEach((vertex, idx) => {
        const pos = toCanvas(vertex.x, vertex.y);
        
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 6, 0, Math.PI * 2);
        
        if (selectedItems.includes(idx)) {
          ctx.fillStyle = '#10b981';
        } else if (hoveredItem?.type === 'vertex' && hoveredItem.idx === idx) {
          ctx.fillStyle = '#06b6d4';
        } else {
          ctx.fillStyle = '#64748b';
        }
        
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    };

    // Clear and draw
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    
    drawGrid();
    drawCreases();
    drawVertices();
  }, [pattern, selectedItems, hoveredItem]);

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const fromCanvas = (cx, cy) => ({
      x: (cx / (CANVAS_SIZE / 4)) - 2,
      y: 2 - (cy / (CANVAS_SIZE / 4))
    });

    const pos = fromCanvas(x, y);

    if (mode === 'addVertex') {
      // Snap to grid
      const snappedX = Math.round(pos.x * 4) / 4;
      const snappedY = Math.round(pos.y * 4) / 4;
      
      onChange({
        ...pattern,
        vertices: [...(pattern.vertices || []), { x: snappedX, y: snappedY }]
      });
    } else if (mode === 'select') {
      // Check if clicking on vertex
      const vertices = pattern.vertices || [];
      let found = false;
      
      vertices.forEach((vertex, idx) => {
        const vPos = {
          x: (vertex.x + 2) * (CANVAS_SIZE / 4),
          y: (2 - vertex.y) * (CANVAS_SIZE / 4)
        };
        
        const dist = Math.sqrt(Math.pow(x - vPos.x, 2) + Math.pow(y - vPos.y, 2));
        if (dist < 10) {
          setSelectedItems([idx]);
          found = true;
        }
      });
      
      if (!found) setSelectedItems([]);
    } else if (mode === 'addCrease' && selectedItems.length === 1) {
      // Find clicked vertex
      const vertices = pattern.vertices || [];
      vertices.forEach((vertex, idx) => {
        const vPos = {
          x: (vertex.x + 2) * (CANVAS_SIZE / 4),
          y: (2 - vertex.y) * (CANVAS_SIZE / 4)
        };
        
        const dist = Math.sqrt(Math.pow(x - vPos.x, 2) + Math.pow(y - vPos.y, 2));
        if (dist < 10 && idx !== selectedItems[0]) {
          onChange({
            ...pattern,
            creases: [...(pattern.creases || []), {
              start: selectedItems[0],
              end: idx,
              type: creaseType,
              angle: creaseType === 'mountain' ? -180 : 180
            }]
          });
          setSelectedItems([]);
        }
      });
    }
  };

  const handleCanvasMouseMove = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check hover on vertices
    const vertices = pattern.vertices || [];
    let hovered = null;
    
    vertices.forEach((vertex, idx) => {
      const vPos = {
        x: (vertex.x + 2) * (CANVAS_SIZE / 4),
        y: (2 - vertex.y) * (CANVAS_SIZE / 4)
      };
      
      const dist = Math.sqrt(Math.pow(x - vPos.x, 2) + Math.pow(y - vPos.y, 2));
      if (dist < 10) {
        hovered = { type: 'vertex', idx };
      }
    });

    setHoveredItem(hovered);
  };

  const deleteSelected = () => {
    if (selectedItems.length === 0) return;
    
    const vertexIdx = selectedItems[0];
    const newVertices = pattern.vertices.filter((_, idx) => idx !== vertexIdx);
    const newCreases = pattern.creases
      .filter(c => c.start !== vertexIdx && c.end !== vertexIdx)
      .map(c => ({
        ...c,
        start: c.start > vertexIdx ? c.start - 1 : c.start,
        end: c.end > vertexIdx ? c.end - 1 : c.end
      }));
    
    onChange({
      ...pattern,
      vertices: newVertices,
      creases: newCreases
    });
    setSelectedItems([]);
  };

  return (
    <Card className="glass-panel border-white/10 p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Crease Pattern Editor</h3>
          <div className="flex gap-2">
            <Badge variant="outline" className="border-white/20 text-slate-300">
              {pattern?.vertices?.length || 0} vertices
            </Badge>
            <Badge variant="outline" className="border-white/20 text-slate-300">
              {pattern?.creases?.length || 0} creases
            </Badge>
          </div>
        </div>

        {/* Mode Selection */}
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setMode('select')}
            className={`${
              mode === 'select'
                ? 'bg-blue-500/20 border-blue-500/30 text-blue-400'
                : 'border-white/10 text-slate-300 hover:bg-white/5'
            }`}
          >
            <MousePointer className="w-4 h-4 mr-1" />
            Select
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setMode('addVertex')}
            className={`${
              mode === 'addVertex'
                ? 'bg-green-500/20 border-green-500/30 text-green-400'
                : 'border-white/10 text-slate-300 hover:bg-white/5'
            }`}
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Vertex
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setMode('addCrease')}
            className={`${
              mode === 'addCrease'
                ? 'bg-purple-500/20 border-purple-500/30 text-purple-400'
                : 'border-white/10 text-slate-300 hover:bg-white/5'
            }`}
          >
            <Grid3x3 className="w-4 h-4 mr-1" />
            Add Crease
          </Button>
        </div>

        {/* Crease Type Selection */}
        {mode === 'addCrease' && (
          <div className="flex gap-2">
            <Label className="text-slate-300 text-sm">Crease Type:</Label>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCreaseType('valley')}
              className={`${
                creaseType === 'valley'
                  ? 'bg-blue-500/20 border-blue-500/30 text-blue-400'
                  : 'border-white/10 text-slate-300'
              }`}
            >
              <Minus className="w-4 h-4 mr-1" />
              Valley
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCreaseType('mountain')}
              className={`${
                creaseType === 'mountain'
                  ? 'bg-red-500/20 border-red-500/30 text-red-400'
                  : 'border-white/10 text-slate-300'
              }`}
            >
              <Mountain className="w-4 h-4 mr-1" />
              Mountain
            </Button>
          </div>
        )}

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          onClick={handleCanvasClick}
          onMouseMove={handleCanvasMouseMove}
          className="w-full border-2 border-white/10 rounded-lg cursor-crosshair"
          style={{ maxWidth: '600px', aspectRatio: '1/1' }}
        />

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={deleteSelected}
            disabled={selectedItems.length === 0}
            className="border-white/10 text-red-400 hover:bg-red-500/10 disabled:opacity-30"
          >
            <Trash2 className="w-4 h-4 mr-1" />
            Delete Selected
          </Button>
        </div>

        {/* Instructions */}
        <div className="text-xs text-slate-400 space-y-1 pt-2 border-t border-white/10">
          <p><strong className="text-slate-300">Select Mode:</strong> Click vertices to select</p>
          <p><strong className="text-slate-300">Add Vertex:</strong> Click anywhere to add a point</p>
          <p><strong className="text-slate-300">Add Crease:</strong> Select a vertex, then click another to connect</p>
          <p className="pt-2"><span className="text-blue-400">━━</span> Valley Fold | <span className="text-red-400">━━</span> Mountain Fold | <span className="text-slate-400">━━</span> Border</p>
        </div>
      </div>
    </Card>
  );
}