import React from 'react';
import { Sparkles, ExternalLink, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { newAITools } from '../data/mockData';

const AIToolsSection = () => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Baru Rilis':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'Beta':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'Available':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Baru Rilis':
        return <Sparkles className="h-3 w-3" />;
      case 'Beta':
        return <AlertCircle className="h-3 w-3" />;
      case 'Available':
        return <CheckCircle className="h-3 w-3" />;
      default:
        return <Clock className="h-3 w-3" />;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  return (
    <section className="py-16 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-gray-900/50 to-gray-800/30 backdrop-blur-xl border border-green-500/20 rounded-full px-6 py-3 mb-6">
            <Sparkles className="h-5 w-5 text-green-400" />
            <span className="text-green-400 font-medium">AI Tools Terbaru</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent">
              Semua AI Tools
            </span>
            <br />
            <span className="text-white">Yang Baru Rilis</span>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Jelajahi koleksi lengkap AI tools dan model terbaru yang baru saja dirilis atau dalam tahap pengembangan
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newAITools.map((tool, index) => (
            <div
              key={tool.id}
              className="group bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-xl border border-green-500/10 rounded-2xl p-6 hover:border-green-400/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-green-400/5 animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-green-100 transition-colors duration-300 mb-1">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    {tool.company}
                  </p>
                </div>
                
                <Badge variant="outline" className={`${getStatusColor(tool.status)} transition-colors duration-300`}>
                  <div className="flex items-center space-x-1">
                    {getStatusIcon(tool.status)}
                    <span>{tool.status}</span>
                  </div>
                </Badge>
              </div>

              {/* Description */}
              <p className="text-gray-400 mb-4 line-clamp-2 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                {tool.description}
              </p>

              {/* Category */}
              <div className="mb-4">
                <Badge variant="outline" className="bg-green-400/10 text-green-300 border-green-500/20 hover:bg-green-400/20 hover:border-green-400/40 transition-all duration-300">
                  {tool.category}
                </Badge>
              </div>

              {/* Features */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {tool.features.slice(0, 3).map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs bg-gray-700/30 text-gray-300 rounded-full border border-gray-600/20 hover:bg-gray-600/30 hover:border-gray-500/40 transition-all duration-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <Clock className="h-3 w-3" />
                  <span>{formatDate(tool.releaseDate)}</span>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-green-400 hover:text-green-300 hover:bg-green-400/10 transition-all duration-300 group/btn"
                >
                  <span className="mr-2 text-sm">Pelajari</span>
                  <ExternalLink className="h-3 w-3 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                </Button>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-green-400/0 via-green-400/5 to-green-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"></div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <Button className="bg-gradient-to-r from-green-400 to-green-300 text-black hover:from-green-300 hover:to-green-200 transition-all duration-300 transform hover:scale-105 px-8 py-3">
            <Sparkles className="h-4 w-4 mr-2" />
            Lihat Semua AI Tools
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AIToolsSection;