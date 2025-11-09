import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Search, Download, Share2, Trash2, Plus, Play, Star, Clock, Layers, Filter, Grid3x3, List, Eye, Heart, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';
import { useModel } from '../contexts/ModelContext';

const LIBRARY_MODELS = [
  { 
    id: 'paper_airplane',
    name: 'Paper Airplane', 
    category: 'Beginner',
    difficulty: 'beginner',
    downloads: 1240,
    likes: 342,
    rating: 4.8,
    steps: 3,
    time: '2 min',
    author: 'Origami Team',
    description: 'Classic paper airplane perfect for beginners',
    tags: ['beginner', 'flying', 'classic'],
    thumbnail: '✈️',
    featured: true,
  },
  { 
    id: 'crane',
    name: 'Origami Crane', 
    category: 'Intermediate',
    difficulty: 'intermediate',
    downloads: 892,
    likes: 256,
    rating: 4.9,
    steps: 4,
    time: '5 min',
    author: 'Sadako Sasaki',
    description: 'Traditional Japanese crane symbolizing peace',
    tags: ['traditional', 'elegant', 'crane'],
    thumbnail: '🦢',
    featured: true,
  },
  { 
    id: 'tessellation',
    name: 'Tessellation Pattern', 
    category: 'Advanced',
    difficulty: 'advanced',
    downloads: 456,
    likes: 128,
    rating: 4.6,
    steps: 3,
    time: '8 min',
    author: 'M.C. Escher',
    description: 'Complex geometric repeating pattern',
    tags: ['advanced', 'geometric', 'pattern'],
    thumbnail: '🔷',
    featured: false,
  },
  { 
    id: 'butterfly',
    name: 'Butterfly', 
    category: 'Intermediate',
    difficulty: 'intermediate',
    downloads: 623,
    likes: 189,
    rating: 4.7,
    steps: 5,
    time: '6 min',
    author: 'Nature Origami',
    description: 'Beautiful butterfly with realistic wings',
    tags: ['intermediate', 'nature', 'colorful'],
    thumbnail: '🦋',
    featured: false,
  },
  { 
    id: 'lotus',
    name: 'Lotus Flower', 
    category: 'Advanced',
    difficulty: 'advanced',
    downloads: 534,
    likes: 201,
    rating: 4.9,
    steps: 6,
    time: '10 min',
    author: 'Zen Masters',
    description: 'Elegant lotus flower with layered petals',
    tags: ['advanced', 'flower', 'beautiful'],
    thumbnail: '🪷',
    featured: true,
  },
  { 
    id: 'boat',
    name: 'Paper Boat', 
    category: 'Beginner',
    difficulty: 'beginner',
    downloads: 987,
    likes: 298,
    rating: 4.5,
    steps: 2,
    time: '1 min',
    author: 'Classic Folds',
    description: 'Simple paper boat that floats on water',
    tags: ['beginner', 'water', 'simple'],
    thumbnail: '⛵',
    featured: false,
  },
];

const difficultyColors = {
  beginner: 'bg-green-500/20 border-green-500/30 text-green-400',
  intermediate: 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400',
  advanced: 'bg-red-500/20 border-red-500/30 text-red-400',
};

export default function Library() {
  const navigate = useNavigate();
  const { saveCustomModel } = useModel();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('popular'); // 'popular', 'recent', 'rating'

  const categories = ['all', 'beginner', 'intermediate', 'advanced'];

  const filteredModels = LIBRARY_MODELS
    .filter(model => {
      const matchesSearch = model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          model.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          model.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || model.difficulty === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'popular') return b.downloads - a.downloads;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  const featuredModels = LIBRARY_MODELS.filter(m => m.featured);

  const handleLoadModel = (modelId) => {
    navigate(`/simulator`);
    toast.success('Model loaded! Select it from the model selector.');
  };

  const handleSimulate = (modelId) => {
    navigate(`/simulator`);
    setTimeout(() => {
      toast.success('Opening simulator...');
    }, 100);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 px-6 py-8 border-b border-white/10 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                Origami Library
                <Badge variant="outline" className="text-sm">
                  {LIBRARY_MODELS.length} Models
                </Badge>
              </h1>
              <p className="text-slate-400">Browse, download, and simulate origami models from the community</p>
            </div>
            <Button 
              onClick={() => navigate('/editor')}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create New Model
            </Button>
          </div>

          {/* Featured Section */}
          {featuredModels.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <h2 className="text-lg font-semibold text-white">Featured Models</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {featuredModels.slice(0, 3).map((model) => (
                  <Card key={model.id} className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/30 hover:border-blue-500/50 transition-all cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{model.thumbnail}</div>
                        <div className="flex-1">
                          <h3 className="text-sm font-bold text-white">{model.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex items-center text-xs text-yellow-400">
                              <Star className="w-3 h-3 fill-yellow-400 mr-1" />
                              {model.rating}
                            </div>
                            <span className="text-xs text-slate-400">• {model.downloads} downloads</span>
                          </div>
                        </div>
                        <Button size="sm" onClick={() => handleSimulate(model.id)}>
                          <Play className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6 space-y-6">
          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search models by name, tags, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  size="sm"
                  variant={selectedCategory === cat ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(cat)}
                  className={selectedCategory === cat ? '' : 'border-slate-700 text-slate-300'}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </Button>
              ))}
            </div>

            {/* View Mode */}
            <div className="flex gap-2 border border-slate-700 rounded-lg p-1">
              <Button
                size="sm"
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                onClick={() => setViewMode('grid')}
                className="px-3"
              >
                <Grid3x3 className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                onClick={() => setViewMode('list')}
                className="px-3"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="recent">Most Recent</option>
            </select>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">
              Showing {filteredModels.length} model{filteredModels.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Models Grid/List */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredModels.map((model) => (
                <Card key={model.id} className="bg-slate-900/50 border-slate-700 hover:border-blue-500/50 transition-all group">
                  <CardContent className="p-5">
                    {/* Thumbnail */}
                    <div className="h-40 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg mb-4 flex items-center justify-center text-6xl relative overflow-hidden group-hover:scale-105 transition-transform">
                      {model.thumbnail}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Content */}
                    <div className="space-y-3">
                      <div>
                        <h3 className="text-lg font-bold text-white mb-1">{model.name}</h3>
                        <p className="text-sm text-slate-400 line-clamp-2">{model.description}</p>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        <div className="flex items-center gap-1">
                          <Layers className="w-3 h-3" />
                          {model.steps} steps
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {model.time}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          {model.rating}
                        </div>
                      </div>

                      {/* Tags and Difficulty */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge className={`text-xs ${difficultyColors[model.difficulty]}`}>
                          {model.difficulty}
                        </Badge>
                        {model.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Stats Row */}
                      <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-800">
                        <span className="flex items-center gap-1">
                          <Download className="w-3 h-3" />
                          {model.downloads}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" />
                          {model.likes}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 pt-2">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-blue-600 hover:bg-blue-700"
                          onClick={() => handleSimulate(model.id)}
                        >
                          <Play className="w-3 h-3 mr-1" />
                          Simulate
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="border-slate-700 text-slate-300 hover:bg-slate-800"
                          onClick={() => toast.success('Preview feature coming soon!')}
                        >
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="border-slate-700 text-slate-300 hover:bg-slate-800"
                          onClick={() => toast.success('Shared to clipboard!')}
                        >
                          <Share2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredModels.map((model) => (
                <Card key={model.id} className="bg-slate-900/50 border-slate-700 hover:border-blue-500/50 transition-all">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      {/* Thumbnail */}
                      <div className="w-20 h-20 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center text-3xl flex-shrink-0">
                        {model.thumbnail}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold text-white mb-1">{model.name}</h3>
                        <p className="text-sm text-slate-400 mb-2">{model.description}</p>
                        <div className="flex items-center gap-3 text-xs text-slate-500">
                          <Badge className={`text-xs ${difficultyColors[model.difficulty]}`}>
                            {model.difficulty}
                          </Badge>
                          <span className="flex items-center gap-1">
                            <Layers className="w-3 h-3" />
                            {model.steps} steps
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {model.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            {model.rating}
                          </span>
                          <span className="flex items-center gap-1">
                            <Download className="w-3 h-3" />
                            {model.downloads}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 flex-shrink-0">
                        <Button size="sm" onClick={() => handleSimulate(model.id)}>
                          <Play className="w-3 h-3 mr-1" />
                          Simulate
                        </Button>
                        <Button size="sm" variant="outline" className="border-slate-700">
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-slate-700">
                          <Share2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* No Results */}
          {filteredModels.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-white mb-2">No models found</h3>
              <p className="text-slate-400 mb-6">Try adjusting your search or filters</p>
              <Button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
