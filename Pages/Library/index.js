
import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, PlaneTakeoff, Bird, Grid3x3, Package, Eye, Download, Star, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const categoryIcons = {
  airplane: PlaneTakeoff,
  bird: Bird,
  tessellation: Grid3x3,
  geometric: Package,
  animal: Bird,
  custom: Package,
};

const difficultyColors = {
  beginner: 'bg-green-500/20 text-green-400 border-green-500/30',
  intermediate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  advanced: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  expert: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export default function Library() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { data: models = [], isLoading } = useQuery({
    queryKey: ['origami-models'],
    queryFn: () => base44.entities.OrigamiModel.list('-created_date'),
    initialData: [],
  });

  const categories = ['all', 'airplane', 'bird', 'tessellation', 'geometric', 'animal', 'custom'];

  const filteredModels = models.filter((model) => {
    const matchesSearch =
      model.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.tags?.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'all' || model.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-6 max-w-[1600px]">
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Model Library</h1>
            <p className="text-slate-400">Browse and load origami patterns for simulation</p>
          </div>
          <Link to={createPageUrl('Editor')}>
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg">
              <Plus className="w-4 h-4 mr-2" />
              Create New Model
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Search models, tags, descriptions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 glass-panel border-white/10 text-white placeholder:text-slate-500 h-12 text-base"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category}
                size="sm"
                variant="outline"
                onClick={() => setSelectedCategory(category)}
                className={`capitalize whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-blue-500/20 border-blue-500/30 text-blue-400'
                    : 'glass-panel border-white/10 text-slate-300 hover:bg-white/5'
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Card key={i} className="glass-panel border-white/10 animate-pulse">
              <div className="h-48 bg-slate-800/50 rounded-t-lg" />
              <CardContent className="p-6">
                <div className="h-6 bg-slate-800/50 rounded mb-2" />
                <div className="h-4 bg-slate-800/50 rounded w-3/4" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredModels.length === 0 ? (
        <Card className="glass-panel border-white/10 p-12 text-center">
          <Package className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No models found</h3>
          <p className="text-slate-400 mb-6">
            {searchQuery
              ? 'Try adjusting your search terms'
              : 'Get started by creating your first origami model'}
          </p>
          <Link to={createPageUrl('Editor')}>
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Create New Model
            </Button>
          </Link>
        </Card>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredModels.map((model) => {
              const CategoryIcon = categoryIcons[model.category] || Package;

              return (
                <Card
                  key={model.id}
                  className="glass-panel border-white/10 hover:border-white/20 transition-all group hover:shadow-xl hover:shadow-blue-500/10"
                >
                  <div className="relative h-48 bg-gradient-to-br from-slate-800 to-slate-900 rounded-t-lg overflow-hidden">
                    {model.thumbnail_url ? (
                      <img
                        src={model.thumbnail_url}
                        alt={model.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <CategoryIcon className="w-16 h-16 text-slate-600 group-hover:text-slate-500 transition-colors" />
                      </div>
                    )}
                    <div className="absolute top-3 right-3 flex gap-2">
                      <Badge className={`${difficultyColors[model.difficulty] || ''} border`}>
                        {model.difficulty}
                      </Badge>
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-white text-lg leading-tight">{model.name}</CardTitle>
                      <CategoryIcon className="w-5 h-5 text-blue-400 flex-shrink-0" />
                    </div>
                    <p className="text-sm text-slate-400 line-clamp-2 mt-2">
                      {model.description || 'No description available'}
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {model.tags && model.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {model.tags.slice(0, 3).map((tag, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="text-xs border-white/10 text-slate-400"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Link to={createPageUrl('Simulator')} className="flex-1">
                        <Button className="w-full bg-blue-500/20 border border-blue-500/30 text-blue-400 hover:bg-blue-500/30">
                          <Eye className="w-4 h-4 mr-2" />
                          Load
                        </Button>
                      </Link>
                      <Button
                        size="icon"
                        variant="outline"
                        className="border-white/10 text-slate-300 hover:bg-white/5"
                      >
                        <Star className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 grid md:grid-cols-4 gap-4">
            <Card className="glass-panel border-white/10 p-6 hover:border-blue-500/30 transition-all">
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-1">
                  {models.length}
                </div>
                <div className="text-sm text-slate-400">Total Models</div>
              </div>
            </Card>
            <Card className="glass-panel border-white/10 p-6 hover:border-blue-500/30 transition-all">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">
                  {models.filter((m) => m.category === 'airplane').length}
                </div>
                <div className="text-sm text-slate-400">Airplanes</div>
              </div>
            </Card>
            <Card className="glass-panel border-white/10 p-6 hover:border-purple-500/30 transition-all">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-1">
                  {models.filter((m) => m.category === 'tessellation').length}
                </div>
                <div className="text-sm text-slate-400">Tessellations</div>
              </div>
            </Card>
            <Card className="glass-panel border-white/10 p-6 hover:border-pink-500/30 transition-all">
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-400 mb-1">
                  {models.filter((m) => m.is_public).length}
                </div>
                <div className="text-sm text-slate-400">Public</div>
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
