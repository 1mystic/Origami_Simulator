import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Pencil, Save, Plus, X, Box, Layers, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { toast } from 'sonner';
import CreasePatternEditor from '../components/editor/CreasePatternEditor';
import Canvas3D from '../components/simulator/Canvas3D';

// Complete paper airplane crease pattern
const PAPER_AIRPLANE_PATTERN = {
  vertices: [
    { x: -2, y: 2 },    // 0: top-left
    { x: 0, y: 2 },     // 1: top-center
    { x: 2, y: 2 },     // 2: top-right
    { x: -2, y: 0 },    // 3: middle-left
    { x: 0, y: 0 },     // 4: center
    { x: 2, y: 0 },     // 5: middle-right
    { x: -2, y: -2 },   // 6: bottom-left
    { x: 0, y: -2 },    // 7: bottom-center
    { x: 2, y: -2 },    // 8: bottom-right
    { x: -1, y: 1 },    // 9: helper point
    { x: 1, y: 1 },     // 10: helper point
    { x: -1, y: -1 },   // 11: helper point
    { x: 1, y: -1 },    // 12: helper point
  ],
  creases: [
    // Border edges
    { start: 0, end: 1, type: 'border', angle: 0 },
    { start: 1, end: 2, type: 'border', angle: 0 },
    { start: 2, end: 5, type: 'border', angle: 0 },
    { start: 5, end: 8, type: 'border', angle: 0 },
    { start: 8, end: 7, type: 'border', angle: 0 },
    { start: 7, end: 6, type: 'border', angle: 0 },
    { start: 6, end: 3, type: 'border', angle: 0 },
    { start: 3, end: 0, type: 'border', angle: 0 },
    
    // Center valley fold
    { start: 1, end: 7, type: 'valley', angle: 180 },
    
    // Nose corner folds
    { start: 0, end: 4, type: 'valley', angle: 135 },
    { start: 2, end: 4, type: 'valley', angle: 135 },
    
    // Wing folds
    { start: 9, end: 11, type: 'mountain', angle: -45 },
    { start: 10, end: 12, type: 'mountain', angle: -45 },
  ]
};

export default function Editor() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState('basic');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'custom',
    difficulty: 'beginner',
    tags: [],
    is_public: false,
    crease_pattern: { vertices: [], creases: [] },
    material_properties: {
      thickness: 0.1,
      stiffness: 0.5,
      mass: 1.0,
    },
  });

  const [currentTag, setCurrentTag] = useState('');
  const [previewFold, setPreviewFold] = useState({ manualFoldAngle: 0 });

  const createModelMutation = useMutation({
    mutationFn: (data) => base44.entities.OrigamiModel.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['origami-models']);
      toast.success('Model created successfully!');
      navigate(createPageUrl('Library'));
    },
    onError: () => {
      toast.error('Failed to create model');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast.error('Please enter a model name');
      return;
    }

    if (formData.crease_pattern.vertices.length === 0) {
      toast.error('Please add at least one vertex to the crease pattern');
      return;
    }

    createModelMutation.mutate({
      ...formData,
      fold_sequence: [],
    });
  };

  const addTag = () => {
    if (currentTag.trim() && !formData.tags.includes(currentTag.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, currentTag.trim()],
      });
      setCurrentTag('');
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((tag) => tag !== tagToRemove),
    });
  };

  const loadPreset = (presetType) => {
    if (presetType === 'paper_airplane') {
      setFormData({
        ...formData,
        name: 'Custom Paper Airplane',
        category: 'airplane',
        crease_pattern: PAPER_AIRPLANE_PATTERN,
      });
      toast.success('Loaded paper airplane template');
    } else if (presetType === 'blank') {
      setFormData({
        ...formData,
        crease_pattern: {
          vertices: [
            { x: -2, y: 2 },
            { x: 2, y: 2 },
            { x: 2, y: -2 },
            { x: -2, y: -2 },
          ],
          creases: [
            { start: 0, end: 1, type: 'border', angle: 0 },
            { start: 1, end: 2, type: 'border', angle: 0 },
            { start: 2, end: 3, type: 'border', angle: 0 },
            { start: 3, end: 0, type: 'border', angle: 0 },
          ],
        },
      });
      toast.success('Loaded blank square template');
    }
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Pencil className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">3D Model Editor</h1>
            <p className="text-slate-400">Design custom origami patterns with crease editor</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Panel - Forms */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="glass-panel border-white/10">
                <TabsTrigger value="basic" className="data-[state=active]:bg-blue-500/20">
                  <Settings className="w-4 h-4 mr-2" />
                  Basic Info
                </TabsTrigger>
                <TabsTrigger value="pattern" className="data-[state=active]:bg-purple-500/20">
                  <Layers className="w-4 h-4 mr-2" />
                  Crease Pattern
                </TabsTrigger>
                <TabsTrigger value="preview" className="data-[state=active]:bg-cyan-500/20">
                  <Box className="w-4 h-4 mr-2" />
                  3D Preview
                </TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-6">
                <Card className="glass-panel border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">Model Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-slate-300">
                        Model Name *
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g., Advanced Paper Airplane"
                        className="glass-panel border-white/10 text-white placeholder:text-slate-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description" className="text-slate-300">
                        Description
                      </Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Describe your origami model..."
                        className="glass-panel border-white/10 text-white placeholder:text-slate-500 min-h-24"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="category" className="text-slate-300">
                          Category
                        </Label>
                        <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                          <SelectTrigger className="glass-panel border-white/10 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="airplane">Airplane</SelectItem>
                            <SelectItem value="bird">Bird</SelectItem>
                            <SelectItem value="tessellation">Tessellation</SelectItem>
                            <SelectItem value="geometric">Geometric</SelectItem>
                            <SelectItem value="animal">Animal</SelectItem>
                            <SelectItem value="custom">Custom</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="difficulty" className="text-slate-300">
                          Difficulty
                        </Label>
                        <Select value={formData.difficulty} onValueChange={(value) => setFormData({ ...formData, difficulty: value })}>
                          <SelectTrigger className="glass-panel border-white/10 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="beginner">Beginner</SelectItem>
                            <SelectItem value="intermediate">Intermediate</SelectItem>
                            <SelectItem value="advanced">Advanced</SelectItem>
                            <SelectItem value="expert">Expert</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-slate-300">Tags</Label>
                      <div className="flex gap-2">
                        <Input
                          value={currentTag}
                          onChange={(e) => setCurrentTag(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                          placeholder="Add tags..."
                          className="glass-panel border-white/10 text-white placeholder:text-slate-500"
                        />
                        <Button
                          type="button"
                          onClick={addTag}
                          variant="outline"
                          className="border-white/10 text-slate-300 hover:bg-white/5"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      {formData.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {formData.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 text-sm"
                            >
                              {tag}
                              <button
                                type="button"
                                onClick={() => removeTag(tag)}
                                className="hover:text-blue-300"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-panel border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">Material Properties</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <Label className="text-slate-300">Thickness (mm)</Label>
                        <span className="text-sm text-cyan-400 font-mono">
                          {formData.material_properties.thickness.toFixed(2)}
                        </span>
                      </div>
                      <Slider
                        value={[formData.material_properties.thickness]}
                        onValueChange={([value]) => setFormData({
                          ...formData,
                          material_properties: { ...formData.material_properties, thickness: value }
                        })}
                        min={0.05}
                        max={0.5}
                        step={0.01}
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <Label className="text-slate-300">Stiffness</Label>
                        <span className="text-sm text-purple-400 font-mono">
                          {formData.material_properties.stiffness.toFixed(2)}
                        </span>
                      </div>
                      <Slider
                        value={[formData.material_properties.stiffness]}
                        onValueChange={([value]) => setFormData({
                          ...formData,
                          material_properties: { ...formData.material_properties, stiffness: value }
                        })}
                        min={0.1}
                        max={1}
                        step={0.05}
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <Label className="text-slate-300">Mass (g)</Label>
                        <span className="text-sm text-orange-400 font-mono">
                          {formData.material_properties.mass.toFixed(1)}
                        </span>
                      </div>
                      <Slider
                        value={[formData.material_properties.mass]}
                        onValueChange={([value]) => setFormData({
                          ...formData,
                          material_properties: { ...formData.material_properties, mass: value }
                        })}
                        min={0.5}
                        max={5}
                        step={0.1}
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="pattern" className="space-y-6">
                <Card className="glass-panel border-white/10">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">Quick Start Templates</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => loadPreset('paper_airplane')}
                        className="h-20 flex-col glass-panel border-white/10 text-slate-300 hover:bg-blue-500/10 hover:border-blue-500/30"
                      >
                        <Box className="w-6 h-6 mb-1 text-blue-400" />
                        Paper Airplane
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => loadPreset('blank')}
                        className="h-20 flex-col glass-panel border-white/10 text-slate-300 hover:bg-purple-500/10 hover:border-purple-500/30"
                      >
                        <Layers className="w-6 h-6 mb-1 text-purple-400" />
                        Blank Square
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <CreasePatternEditor
                  pattern={formData.crease_pattern}
                  onChange={(pattern) => setFormData({ ...formData, crease_pattern: pattern })}
                />
              </TabsContent>

              <TabsContent value="preview" className="space-y-6">
                <Card className="glass-panel border-white/10 p-4">
                  <div className="h-[500px]">
                    <Canvas3D
                      model="custom"
                      physicsConfig={{ windStrength: 0, gravity: 9.81, airDensity: 1.2, paperStiffness: 0.5, windDirection: { x: 1, z: 0 } }}
                      isSimulating={false}
                      foldState={previewFold}
                      currentFoldStep={0}
                      creasePattern={formData.crease_pattern}
                    />
                  </div>
                </Card>

                <Card className="glass-panel border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">Preview Controls</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <Label className="text-slate-300">Fold Angle</Label>
                        <span className="text-sm text-cyan-400 font-mono">
                          {previewFold.manualFoldAngle}°
                        </span>
                      </div>
                      <Slider
                        value={[previewFold.manualFoldAngle]}
                        onValueChange={([value]) => setPreviewFold({ ...previewFold, manualFoldAngle: value })}
                        min={0}
                        max={180}
                        step={5}
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Panel - Actions */}
          <div className="space-y-6">
            <Card className="glass-panel border-white/10 p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-white mb-4">Actions</h3>
              <div className="space-y-3">
                <Button
                  type="submit"
                  disabled={createModelMutation.isPending}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                >
                  {createModelMutation.isPending ? (
                    <>Saving...</>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Model
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate(createPageUrl('Library'))}
                  className="w-full border-white/10 text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </Button>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10 space-y-3 text-sm">
                <div className="flex justify-between text-slate-400">
                  <span>Vertices:</span>
                  <span className="text-cyan-400 font-mono">
                    {formData.crease_pattern.vertices?.length || 0}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Creases:</span>
                  <span className="text-purple-400 font-mono">
                    {formData.crease_pattern.creases?.length || 0}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Tags:</span>
                  <span className="text-blue-400 font-mono">
                    {formData.tags?.length || 0}
                  </span>
                </div>
              </div>
            </Card>

            <Card className="glass-panel border-white/10 p-6">
              <h3 className="text-lg font-semibold text-white mb-3">Editor Guide</h3>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">1.</span>
                  <span>Fill in basic model information</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">2.</span>
                  <span>Design crease pattern or load template</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">3.</span>
                  <span>Preview your model in 3D</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400">4.</span>
                  <span>Save and test in simulator</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}